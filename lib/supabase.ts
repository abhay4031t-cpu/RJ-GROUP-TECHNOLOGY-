import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Lazy singleton client instances
let supabaseInstance: SupabaseClient | null = null;
let lastUsedCredsKey: string | null = null;

export const SUPABASE_FOUNDER_BUCKET = 'founder-portraits';

/**
 * Retrieves and validates Supabase credentials from environment variables.
 * Cleans quotes, whitespace, and strips any paths (/storage/v1, /rest/v1, trailing slashes)
 * to guarantee that creds.url is strictly the base project origin: https://<project-ref>.supabase.co
 */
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

  // 1. Clean URL: strip quotes and whitespace
  let cleanUrl = rawUrl.trim().replace(/^["']|["']$/g, '').trim();

  if (!cleanUrl) {
    return null;
  }

  // Ensure protocol is present
  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    cleanUrl = `https://${cleanUrl}`;
  }

  // Parse URL and extract STRICTLY the origin (protocol + host), e.g. https://xyz.supabase.co
  // This removes any accidental /storage/v1, /storage/v1/object, /rest/v1, or trailing slashes
  try {
    const parsedUrl = new URL(cleanUrl);
    cleanUrl = parsedUrl.origin;
  } catch (err) {
    console.warn('[Supabase] Failed to parse URL with URL constructor, falling back to regex clean:', err);
    cleanUrl = cleanUrl.replace(/\/+$/, '');
  }

  // 2. Clean Key: strip quotes, whitespace, and optional "Bearer " prefix
  let cleanKey = rawKey.trim().replace(/^["']|["']$/g, '').trim();
  if (cleanKey.startsWith('Bearer ')) {
    cleanKey = cleanKey.slice(7).trim();
  }

  if (!cleanUrl || !cleanKey) {
    return null;
  }

  return { url: cleanUrl, key: cleanKey };
}

/**
 * Returns a configured Supabase client instance.
 */
export function getSupabaseClient(forceNew = false): SupabaseClient | null {
  const creds = getSupabaseCredentials();
  if (!creds) {
    return null;
  }

  const credsKey = `${creds.url}::${creds.key}`;
  if (!forceNew && supabaseInstance && lastUsedCredsKey === credsKey) {
    return supabaseInstance;
  }

  try {
    supabaseInstance = createClient(creds.url, creds.key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
    lastUsedCredsKey = credsKey;
    return supabaseInstance;
  } catch (err) {
    console.error('[Supabase] Failed to initialize Supabase client:', err);
    return null;
  }
}

/**
 * Sanitizes an image extension (e.g. 'jpeg', 'image/png', '.jpg' -> 'jpg', 'png', etc.)
 */
export function sanitizeExtension(extOrMime?: string | null): string {
  if (!extOrMime) return 'jpg';
  let cleaned = extOrMime.toLowerCase().trim();
  if (cleaned.startsWith('.')) cleaned = cleaned.slice(1);
  if (cleaned.includes('/')) {
    cleaned = cleaned.split('/').pop() || 'jpg';
  }
  if (cleaned === 'jpeg') return 'jpg';
  cleaned = cleaned.replace(/[^a-z0-9]/g, '');
  if (!['jpg', 'png', 'webp', 'gif', 'avif'].includes(cleaned)) {
    return 'jpg';
  }
  return cleaned;
}

/**
 * Builds a strictly sanitized relative file path for Supabase Storage.
 * Output format: "founder/founder-<timestamp>-<random>.<ext>"
 * Guarantees NO leading slash, NO backslashes, NO full URL, NO bucket prefix, NO spaces.
 */
export function generateFounderStoragePath(extensionOrFilename?: string | null): string {
  const timestamp = Date.now();
  const randomStr = Math.random().toString(36).substring(2, 9);
  
  let ext = 'jpg';
  if (extensionOrFilename && typeof extensionOrFilename === 'string') {
    if (extensionOrFilename.includes('.')) {
      const parts = extensionOrFilename.split('.');
      ext = parts[parts.length - 1];
    } else {
      ext = extensionOrFilename;
    }
  }
  const cleanExt = sanitizeExtension(ext);
  
  // Format strictly: founder/founder-<timestamp>-<random>.<ext>
  return `founder/founder-${timestamp}-${randomStr}.${cleanExt}`;
}

/**
 * Extracts and strictly sanitizes a relative object path within the 'founder-portraits' bucket.
 * Handles full URLs (e.g. https://.../storage/v1/object/public/founder-portraits/founder/xyz.jpg),
 * paths with leading slashes (/founder/xyz.jpg), duplicate bucket names, query strings, etc.
 * 
 * Returns clean relative path: "founder/<filename>.<ext>" or null if invalid.
 */
export function extractRelativeStoragePath(input: string | null | undefined): string | null {
  if (!input || typeof input !== 'string') return null;

  let pathStr = input.trim();
  if (!pathStr || pathStr === 'undefined' || pathStr === 'null') return null;

  // 1. Strip quotes
  pathStr = pathStr.replace(/^["']|["']$/g, '').trim();

  // 2. If it's a full URL, parse pathname
  if (pathStr.startsWith('http://') || pathStr.startsWith('https://')) {
    try {
      const urlObj = new URL(pathStr);
      pathStr = urlObj.pathname;
    } catch {
      pathStr = pathStr.split('?')[0].split('#')[0];
    }
  } else {
    pathStr = pathStr.split('?')[0].split('#')[0];
  }

  // 3. Normalize slashes
  pathStr = pathStr.replace(/\\+/g, '/');

  // 4. Look for known Supabase storage URL prefixes in pathname
  const bucketMarker = `/${SUPABASE_FOUNDER_BUCKET}/`;
  const markerIdx = pathStr.indexOf(bucketMarker);
  if (markerIdx !== -1) {
    pathStr = pathStr.slice(markerIdx + bucketMarker.length);
  } else if (pathStr.startsWith(`${SUPABASE_FOUNDER_BUCKET}/`)) {
    pathStr = pathStr.slice(SUPABASE_FOUNDER_BUCKET.length + 1);
  }

  // 5. Strip all leading and trailing slashes
  pathStr = pathStr.replace(/^\/+/, '').replace(/\/+$/, '').trim();

  // 6. Ensure it belongs to the 'founder' folder
  if (!pathStr.startsWith('founder/')) {
    const filename = pathStr.split('/').pop()?.trim();
    if (!filename) return null;
    pathStr = `founder/${filename}`;
  }

  // 7. Sanitize filename segment
  const parts = pathStr.split('/');
  const rawFilename = parts[parts.length - 1];
  const cleanFilename = rawFilename.replace(/[^a-zA-Z0-9._-]/g, '_');
  if (!cleanFilename || cleanFilename === '.' || cleanFilename === '..') {
    return null;
  }

  return `founder/${cleanFilename}`;
}

export interface UploadPortraitResult {
  success: boolean;
  publicUrl?: string;
  storagePath?: string;
  bucket?: string;
  error?: string;
}

/**
 * Deletes an existing founder portrait from Supabase Storage.
 * Safely handles full URLs, relative paths, or local fallback assets (which are ignored).
 */
export async function deletePortraitFromSupabaseStorage(
  imagePathOrUrl: string | null | undefined
): Promise<{ success: boolean; error?: string; deletedPath?: string }> {
  if (!imagePathOrUrl) {
    return { success: true };
  }

  // If it's a local static asset (e.g. /abhay-maurya.jpg or default placeholder), do not attempt deletion
  if (
    imagePathOrUrl.startsWith('/') &&
    !imagePathOrUrl.includes('founder-portraits') &&
    !imagePathOrUrl.startsWith('/founder/')
  ) {
    return { success: true };
  }

  const relativePath = extractRelativeStoragePath(imagePathOrUrl);
  if (!relativePath) {
    return { success: true };
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      success: false,
      error: 'Supabase client not configured for deletion',
    };
  }

  console.log(`[Supabase Storage] Deleting previous portrait -> Bucket: "${SUPABASE_FOUNDER_BUCKET}", Object Path: "${relativePath}"`);

  try {
    const { error } = await supabase.storage
      .from(SUPABASE_FOUNDER_BUCKET)
      .remove([relativePath]);

    if (error) {
      console.error(`[Supabase Storage] Delete error for Bucket: "${SUPABASE_FOUNDER_BUCKET}", Object Path: "${relativePath}":`, error);
      return {
        success: false,
        error: `Supabase Storage Delete Error for Bucket "${SUPABASE_FOUNDER_BUCKET}", Object Path "${relativePath}": ${error.message}`,
      };
    }

    console.log(`[Supabase Storage] Successfully deleted object: "${relativePath}"`);
    return { success: true, deletedPath: relativePath };
  } catch (err: any) {
    console.error(`[Supabase Storage] Unexpected error deleting object "${relativePath}":`, err);
    return {
      success: false,
      error: err?.message || 'Exception during Supabase Storage deletion',
    };
  }
}

/**
 * Uploads a founder portrait buffer directly to Supabase Storage 'founder-portraits' bucket.
 * Guarantees a strictly valid relative path: "founder/<unique-filename>.<extension>".
 */
export async function uploadPortraitToSupabaseStorage(
  buffer: Buffer | Uint8Array,
  fileNameOrExtension?: string | null,
  contentType?: string | null,
  oldPhotoPathOrUrl?: string | null
): Promise<UploadPortraitResult> {
  const creds = getSupabaseCredentials();
  const supabase = getSupabaseClient();

  if (!supabase || !creds) {
    return {
      success: false,
      error: 'Supabase credentials (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY / VITE_SUPABASE_ANON_KEY) are not configured in environment variables.',
    };
  }

  const bucket = SUPABASE_FOUNDER_BUCKET;

  // Always generate a clean, validated relative path strictly formatted as:
  // "founder/founder-<timestamp>-<random>.<extension>"
  const relativePath = generateFounderStoragePath(fileNameOrExtension);

  // Validate the path satisfies all strict constraints:
  // - Never empty, null, or undefined
  // - Never starts with '/' or contains '\\'
  // - Never starts with 'http://' or 'https://'
  // - Strictly 'founder/<filename>.<ext>'
  if (
    !relativePath ||
    relativePath.startsWith('/') ||
    relativePath.includes('\\') ||
    relativePath.startsWith('http://') ||
    relativePath.startsWith('https://') ||
    !relativePath.startsWith('founder/')
  ) {
    const errorMsg = `Invalid storage path: "${relativePath}". Supabase Storage upload requires a valid relative path formatted as "founder/<unique-filename>.<ext>".`;
    console.error(`[Supabase Storage] ${errorMsg}`);
    return {
      success: false,
      error: errorMsg,
    };
  }

  const finalContentType = contentType || 'image/jpeg';

  // Log the final Supabase URL, bucket, and relative path immediately before upload (WITHOUT the service key)
  console.log(
    `[Supabase Storage] Final Target -> Base URL: "${creds.url}", Bucket: "${bucket}", Relative Path: "${relativePath}", Content-Type: "${finalContentType}", Size: ${buffer.length} bytes`
  );

  try {
    // 1. Upload to Supabase Storage bucket 'founder-portraits'
    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(relativePath, buffer, {
        contentType: finalContentType,
        upsert: true,
        cacheControl: '3600',
      });

    if (uploadError) {
      console.error(
        `[Supabase Storage] Upload FAILED -> Bucket: "${bucket}", Object Path: "${relativePath}". Error details:`,
        uploadError
      );

      const rawErrorMsg = uploadError.message || (uploadError as any).error || 'Upload failed';

      if (
        rawErrorMsg.toLowerCase().includes('bucket not found') ||
        (uploadError as any).statusCode === 404 ||
        (uploadError as any).statusCode === '404'
      ) {
        return {
          success: false,
          error: `Supabase Storage Bucket "${bucket}" not found in project ${creds.url}. Please ensure the bucket "${bucket}" exists in your Supabase project.`,
        };
      }

      if (
        rawErrorMsg.toLowerCase().includes('row-level security') ||
        rawErrorMsg.toLowerCase().includes('rls') ||
        (uploadError as any).statusCode === 403 ||
        (uploadError as any).statusCode === '403'
      ) {
        return {
          success: false,
          error: `Supabase Storage RLS Policy error on Bucket "${bucket}", Path: "${relativePath}". Ensure SUPABASE_SERVICE_ROLE_KEY is set in your server environment variables or public SELECT policy exists.`,
        };
      }

      return {
        success: false,
        error: `Supabase Storage Error for Bucket "${bucket}", Path "${relativePath}": ${rawErrorMsg}`,
      };
    }

    // 2. Generate the official public URL using Supabase Storage getPublicUrl()
    const { data: publicUrlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(relativePath);

    if (!publicUrlData || !publicUrlData.publicUrl) {
      console.error(`[Supabase Storage] getPublicUrl returned empty data for Bucket: "${bucket}", Path: "${relativePath}"`);
      return {
        success: false,
        error: `Failed to retrieve public URL for Bucket "${bucket}", Path "${relativePath}" from Supabase Storage`,
      };
    }

    const publicUrl = publicUrlData.publicUrl;
    console.log(`[Supabase Storage] Upload successful -> Public URL: ${publicUrl}`);

    // 3. If an old photo was provided and is different, clean it up asynchronously
    if (oldPhotoPathOrUrl && typeof oldPhotoPathOrUrl === 'string') {
      const oldRelative = extractRelativeStoragePath(oldPhotoPathOrUrl);
      if (oldRelative && oldRelative !== relativePath) {
        deletePortraitFromSupabaseStorage(oldRelative).catch((delErr) => {
          console.warn('[Supabase Storage] Non-blocking cleanup warning:', delErr);
        });
      }
    }

    return {
      success: true,
      publicUrl,
      storagePath: relativePath,
      bucket,
    };
  } catch (err: any) {
    console.error(`[Supabase Storage] Unexpected exception during upload to Bucket "${bucket}", Path "${relativePath}":`, err);
    return {
      success: false,
      error: err?.message || `Unexpected exception during Supabase Storage upload to "${relativePath}"`,
    };
  }
}
