import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Lazy singleton client instances
let supabaseInstance: SupabaseClient | null = null;

export const SUPABASE_FOUNDER_BUCKET = 'founder-portraits';

export function getSupabaseCredentials(): { url: string; key: string } | null {
  const rawUrl =
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  // On the server/API routes, prefer SUPABASE_SERVICE_ROLE_KEY for administrative storage access
  const rawKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_KEY;

  if (!rawUrl || !rawKey) {
    return null;
  }

  // Sanitize URL: strip quotes, leading/trailing whitespace, and any trailing slashes
  const cleanUrl = rawUrl
    .trim()
    .replace(/^["']|["']$/g, '')
    .replace(/\/+$/, '');

  // Sanitize Key: strip quotes and whitespace
  const cleanKey = rawKey
    .trim()
    .replace(/^["']|["']$/g, '');

  if (!cleanUrl || !cleanKey) {
    return null;
  }

  return { url: cleanUrl, key: cleanKey };
}

export function getSupabaseClient(): SupabaseClient | null {
  if (supabaseInstance) return supabaseInstance;

  const creds = getSupabaseCredentials();
  if (!creds) {
    return null;
  }

  try {
    supabaseInstance = createClient(creds.url, creds.key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
    return supabaseInstance;
  } catch (err) {
    console.error('[Supabase] Failed to initialize Supabase client:', err);
    return null;
  }
}

/**
 * Builds a strictly sanitized relative file path for Supabase Storage.
 * Output format: "founder/founder-<timestamp>-<random>.<ext>"
 * Ensures NO leading slashes, backslashes, full URLs, or duplicate bucket prefixes.
 */
export function generateFounderStoragePath(extension: string): string {
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 8);
  const cleanExt = (extension || 'jpg').replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'jpg';
  
  // Format: founder/founder-<timestamp>-<random>.<ext>
  return `founder/founder-${timestamp}-${randomStr}.${cleanExt}`;
}

export interface UploadPortraitResult {
  success: boolean;
  publicUrl?: string;
  storagePath?: string;
  bucket?: string;
  error?: string;
}

/**
 * Uploads a founder portrait buffer directly to Supabase Storage 'founder-portraits' bucket.
 */
export async function uploadPortraitToSupabaseStorage(
  buffer: Buffer | Uint8Array,
  fileNameOrExtension: string,
  contentType: string
): Promise<UploadPortraitResult> {
  const creds = getSupabaseCredentials();
  const supabase = getSupabaseClient();

  if (!supabase || !creds) {
    return {
      success: false,
      error: 'Supabase environment variables (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY) are not configured in the environment.',
    };
  }

  const bucket = SUPABASE_FOUNDER_BUCKET;

  // Generate or sanitize storage path
  let relativePath: string;
  if (fileNameOrExtension.includes('/')) {
    // If a path was passed, sanitize it rigorously
    relativePath = fileNameOrExtension
      .replace(/^["']|["']$/g, '')
      .replace(/\\+/g, '/')
      .replace(/^\/+/, '') // No leading slash!
      .trim();

    // Strip duplicate bucket prefix if present
    if (relativePath.startsWith(`${bucket}/`)) {
      relativePath = relativePath.slice(bucket.length + 1).replace(/^\/+/, '');
    }
  } else {
    // Extract extension and generate standard clean path: founder/founder-<timestamp>-<random>.<ext>
    const ext = fileNameOrExtension.includes('.')
      ? fileNameOrExtension.split('.').pop() || 'jpg'
      : fileNameOrExtension;
    relativePath = generateFounderStoragePath(ext);
  }

  // Safety assertions
  if (!relativePath || relativePath.startsWith('/') || relativePath.includes('\\')) {
    return {
      success: false,
      error: `Invalid storage path generated: "${relativePath}". Storage paths must not start with a slash or contain backslashes.`,
    };
  }

  console.log(`[Supabase Storage] Uploading to Bucket: "${bucket}", Relative Path: "${relativePath}", Content-Type: "${contentType}"`);

  try {
    // 1. Upload the object to the bucket with upsert
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(relativePath, buffer, {
        contentType,
        upsert: true,
        cacheControl: '3600',
      });

    if (uploadError) {
      console.error('[Supabase Storage] Upload error details:', uploadError);
      
      const errorMessage = uploadError.message || (uploadError as any).error || 'Upload error';
      
      // Provide clear actionable feedback if bucket does not exist or permissions are restricted
      if (
        errorMessage.toLowerCase().includes('bucket not found') ||
        (uploadError as any).statusCode === 404 ||
        (uploadError as any).statusCode === '404'
      ) {
        return {
          success: false,
          error: `Supabase Storage bucket "${bucket}" not found. Please ensure the public bucket named "${bucket}" exists in your Supabase dashboard.`,
        };
      }

      if (
        errorMessage.toLowerCase().includes('row-level security') ||
        errorMessage.toLowerCase().includes('rls') ||
        (uploadError as any).statusCode === 403 ||
        (uploadError as any).statusCode === '403'
      ) {
        return {
          success: false,
          error: `Supabase Storage RLS policy error on bucket "${bucket}". Please ensure public INSERT/SELECT policies are enabled for "${bucket}".`,
        };
      }

      return {
        success: false,
        error: `Supabase Storage Error: ${errorMessage}`,
      };
    }

    // 2. Obtain the official public URL via Supabase Storage getPublicUrl()
    const { data: publicUrlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(relativePath);

    if (!publicUrlData || !publicUrlData.publicUrl) {
      return {
        success: false,
        error: 'Failed to retrieve public URL from Supabase Storage',
      };
    }

    const publicUrl = publicUrlData.publicUrl;
    console.log(`[Supabase Storage] Successfully generated Public URL: ${publicUrl}`);

    return {
      success: true,
      publicUrl,
      storagePath: relativePath,
      bucket,
    };
  } catch (err: any) {
    console.error('[Supabase Storage] Unexpected upload exception:', err);
    return {
      success: false,
      error: err?.message || 'Unexpected exception during Supabase Storage upload',
    };
  }
}
