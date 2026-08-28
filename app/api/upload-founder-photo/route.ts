import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { DEFAULT_SITE_CONFIG, SiteConfig } from '@/lib/siteConfig';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
];

const CONFIG_FILE_PATH = path.join(process.cwd(), 'data', 'site-config.json');

async function getOrInitConfig(): Promise<SiteConfig> {
  try {
    const raw = await fs.readFile(CONFIG_FILE_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';
    let buffer: Buffer | null = null;
    let mimeType = '';
    let extension = 'jpg';

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const file = formData.get('file') as File | null;

      if (!file) {
        return NextResponse.json(
          { success: false, error: 'No image file provided in upload request' },
          { status: 400 }
        );
      }

      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { success: false, error: `Image file is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Max size is 10MB.` },
          { status: 400 }
        );
      }

      mimeType = file.type;
      if (!ALLOWED_MIME_TYPES.includes(mimeType.toLowerCase())) {
        return NextResponse.json(
          { success: false, error: `Unsupported image format (${mimeType}). Please upload JPG, PNG, WebP, or GIF.` },
          { status: 400 }
        );
      }

      const bytes = await file.arrayBuffer();
      buffer = Buffer.from(bytes);

      if (mimeType.includes('png')) extension = 'png';
      else if (mimeType.includes('webp')) extension = 'webp';
      else if (mimeType.includes('gif')) extension = 'gif';
      else extension = 'jpg';
    } else {
      // JSON body with base64 data
      const json = await req.json();
      const base64Data = json.image || json.base64;
      if (!base64Data || typeof base64Data !== 'string') {
        return NextResponse.json(
          { success: false, error: 'Invalid image data' },
          { status: 400 }
        );
      }

      const matches = base64Data.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        return NextResponse.json(
          { success: false, error: 'Invalid base64 image encoding' },
          { status: 400 }
        );
      }

      mimeType = matches[1];
      if (!ALLOWED_MIME_TYPES.includes(mimeType.toLowerCase())) {
        return NextResponse.json(
          { success: false, error: `Unsupported image format (${mimeType}). Please upload JPG, PNG, WebP, or GIF.` },
          { status: 400 }
        );
      }

      buffer = Buffer.from(matches[2], 'base64');
      if (buffer.length > MAX_FILE_SIZE) {
        return NextResponse.json(
          { success: false, error: 'Image exceeds maximum 10MB limit' },
          { status: 400 }
        );
      }

      if (mimeType.includes('png')) extension = 'png';
      else if (mimeType.includes('webp')) extension = 'webp';
      else if (mimeType.includes('gif')) extension = 'gif';
      else extension = 'jpg';
    }

    if (!buffer || buffer.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Empty file buffer received' },
        { status: 400 }
      );
    }

    // Ensure target uploads directory exists
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });

    // Generate unique timestamped filename for cache busting across all browsers
    const timestamp = Date.now();
    const filename = `founder-portrait-${timestamp}.${extension}`;
    const publicFilePath = path.join(uploadsDir, filename);

    // Write file to /public/uploads/founder-portrait-<timestamp>.<ext>
    await fs.writeFile(publicFilePath, buffer);

    // Also write to standard default files in /public for maximum compatibility
    const defaultJpgPath = path.join(process.cwd(), 'public', 'abhay-maurya.jpg');
    const defaultFounderPath = path.join(process.cwd(), 'public', 'founder.jpg');
    await fs.writeFile(defaultJpgPath, buffer).catch((e) => console.warn('Could not overwrite default abhay-maurya.jpg:', e));
    await fs.writeFile(defaultFounderPath, buffer).catch((e) => console.warn('Could not overwrite default founder.jpg:', e));

    const publicUrl = `/uploads/${filename}`;

    // Update persistent site-config.json
    const config = await getOrInitConfig();
    const updatedConfig: SiteConfig = {
      ...config,
      founder: {
        ...config.founder,
        imagePath: publicUrl,
      },
    };

    await fs.mkdir(path.dirname(CONFIG_FILE_PATH), { recursive: true });
    await fs.writeFile(CONFIG_FILE_PATH, JSON.stringify(updatedConfig, null, 2), 'utf-8');

    return NextResponse.json({
      success: true,
      message: 'Founder profile photo uploaded and permanently saved',
      url: publicUrl,
      imagePath: publicUrl,
      config: updatedConfig,
    });
  } catch (error: any) {
    console.error('Error handling profile photo upload:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Server error uploading profile photo' },
      { status: 500 }
    );
  }
}
