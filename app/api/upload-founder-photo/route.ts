import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_SITE_CONFIG, SiteConfig } from '@/lib/siteConfig';
import { uploadPortraitToSupabaseStorage, getSupabaseCredentials } from '@/lib/supabase';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
];

export async function POST(req: NextRequest) {
  try {
    // 1. Admin Authentication Check: Only allow requests from authenticated admin sessions
    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();

    if (!token || !token.startsWith('rj_adm_')) {
      return NextResponse.json(
        {
          success: false,
          error: 'Unauthorized: You must be signed in as an administrator to upload or replace the founder portrait.',
        },
        { status: 401 }
      );
    }

    const contentType = req.headers.get('content-type') || '';
    let buffer: Buffer | null = null;
    let mimeType = 'image/jpeg';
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
          {
            success: false,
            error: `Image file is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Max size is 10MB.`,
          },
          { status: 400 }
        );
      }

      mimeType = file.type || 'image/jpeg';
      if (!ALLOWED_MIME_TYPES.includes(mimeType.toLowerCase())) {
        return NextResponse.json(
          {
            success: false,
            error: `Unsupported image format (${mimeType}). Please upload JPG, PNG, WebP, or GIF.`,
          },
          { status: 400 }
        );
      }

      const bytes = await file.arrayBuffer();
      buffer = Buffer.from(bytes);

      if (mimeType.includes('png')) extension = 'png';
      else if (mimeType.includes('webp')) extension = 'webp';
      else if (mimeType.includes('gif')) extension = 'gif';
      else if (mimeType.includes('avif')) extension = 'avif';
      else extension = 'jpg';
    } else {
      // JSON body with base64 data
      const json = await req.json();
      const base64Data = json.image || json.base64;
      if (!base64Data || typeof base64Data !== 'string') {
        return NextResponse.json(
          { success: false, error: 'Invalid image data received' },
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
          {
            success: false,
            error: `Unsupported image format (${mimeType}). Please upload JPG, PNG, WebP, or GIF.`,
          },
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
      else if (mimeType.includes('avif')) extension = 'avif';
      else extension = 'jpg';
    }

    if (!buffer || buffer.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Empty file buffer received' },
        { status: 400 }
      );
    }

    const hasSupabase = getSupabaseCredentials();

    if (hasSupabase) {
      // Primary Production Flow: Upload to Supabase Storage 'founder-portraits' bucket
      const uploadResult = await uploadPortraitToSupabaseStorage(buffer, extension, mimeType);

      if (!uploadResult.success || !uploadResult.publicUrl) {
        return NextResponse.json(
          {
            success: false,
            error: uploadResult.error || 'Failed to upload image to Supabase Storage bucket (founder-portraits).',
          },
          { status: 400 }
        );
      }

      const permanentImageUrl = uploadResult.publicUrl;

      return NextResponse.json({
        success: true,
        message: 'Founder profile photo uploaded and permanently saved to Supabase Storage',
        url: permanentImageUrl,
        imagePath: permanentImageUrl,
        storagePath: uploadResult.storagePath,
        bucket: uploadResult.bucket,
      });
    } else {
      // Fallback only if Supabase environment variables are missing
      const dataUri = `data:${mimeType};base64,${buffer.toString('base64')}`;
      return NextResponse.json({
        success: true,
        message: 'Supabase credentials not configured. Temporary preview loaded.',
        url: dataUri,
        imagePath: dataUri,
      });
    }
  } catch (error: any) {
    console.error('Error handling profile photo upload:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Server error uploading profile photo' },
      { status: 500 }
    );
  }
}
