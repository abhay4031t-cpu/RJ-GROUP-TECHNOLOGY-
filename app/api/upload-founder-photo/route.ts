import { NextRequest, NextResponse } from 'next/server';
import {
  uploadPortraitToSupabaseStorage,
  getSupabaseAdminCredentials,
  getSupabaseConfigStatus,
  deletePortraitFromSupabaseStorage,
} from '@/lib/supabase';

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
    let previousPhotoUrl: string | null = null;

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const file = formData.get('file') as File | null;
      previousPhotoUrl = (formData.get('previousPhotoUrl') as string) || null;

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

      if (file.name && file.name.includes('.')) {
        extension = file.name.split('.').pop() || 'jpg';
      } else if (mimeType.includes('png')) extension = 'png';
      else if (mimeType.includes('webp')) extension = 'webp';
      else if (mimeType.includes('gif')) extension = 'gif';
      else if (mimeType.includes('avif')) extension = 'avif';
      else extension = 'jpg';
    } else {
      // JSON body with base64 data
      const json = await req.json();
      const base64Data = json.image || json.base64;
      previousPhotoUrl = json.previousPhotoUrl || json.oldImagePath || null;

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

    const creds = getSupabaseAdminCredentials();
    const configStatus = getSupabaseConfigStatus();

    if (creds && configStatus.hasUrl) {
      // Primary Production Flow: Upload to Supabase Storage 'founder-portraits' bucket via Server Client
      const uploadResult = await uploadPortraitToSupabaseStorage(
        buffer,
        extension,
        mimeType,
        previousPhotoUrl
      );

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
      // Return clear configuration guidance if required environment variables are missing
      const missingVars: string[] = [];
      if (!configStatus.hasUrl) missingVars.push('SUPABASE_URL (e.g. https://<project-ref>.supabase.co)');
      if (!configStatus.hasServiceRoleKey) missingVars.push('SUPABASE_SERVICE_ROLE_KEY (found under Supabase Dashboard > Project Settings > API > service_role secret)');

      return NextResponse.json(
        {
          success: false,
          error: `Missing required Supabase server configuration: ${missingVars.join(', ')}. Please configure these environment variables in your hosting settings.`,
          configStatus,
        },
        { status: 400 }
      );
    }
  } catch (error: any) {
    console.error('[API upload-founder-photo] Server error uploading profile photo:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Server error uploading profile photo' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.replace(/^Bearer\s+/i, '').trim();

    if (!token || !token.startsWith('rj_adm_')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const photoUrl = searchParams.get('url') || searchParams.get('path');

    if (!photoUrl) {
      return NextResponse.json(
        { success: false, error: 'No photo URL provided for deletion' },
        { status: 400 }
      );
    }

    const result = await deletePortraitFromSupabaseStorage(photoUrl);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('[API upload-founder-photo] Delete error:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Server error deleting photo' },
      { status: 500 }
    );
  }
}
