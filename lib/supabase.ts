import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Lazy singleton admin client instance
let adminSupabaseInstance: SupabaseClient | null = null;
let lastUsedAdminKey: string | null = null;

export const SUPABASE_FOUNDER_BUCKET = 'founder-portraits';

export interface SupabaseConfigStatus {
  hasUrl: boolean;
  hasServiceRoleKey: boolean;
  hasAnonKey: boolean;
  cleanUrl: string | null;
}

/**
 * Checks the availability and validity of Supabase environment variables on the server.
 */
export function getSupabaseConfigStatus(): SupabaseConfigStatus {
  const rawUrl =
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  const rawServiceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_KEY;

  const rawAnonKey =
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_KEY;

  let cleanUrl: string | null = null;
  if (rawUrl && typeof rawUrl === 'string') {
    let trimmed = rawUrl.trim().replace(/^["']|["']$/g, '').trim();
    if (trimmed) {
      if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
        trimmed = `https://${trimmed}`;
      }
      try {
        const parsed = new URL(trimmed);
        cleanUrl = parsed.origin; // e.g. https://<project-ref>.supabase.co
      } catch {
        cleanUrl = trimmed.replace(/\/+$/, '');
      }
    }
  }

  return {
    hasUrl: Boolean(cleanUrl),
    hasServiceRoleKey: Boolean(rawServiceKey && rawServiceKey.trim().length > 0),
    hasAnonKey: Boolean(rawAnonKey && rawAnonKey.trim().length > 0),
    cleanUrl,
  };
}

/**
 * Retrieves and validates server-side administrative credentials.
 * Prioritizes SUPABASE_SERVICE_ROLE_KEY for server-side operations to bypass RLS.
 */
export function getSupabaseAdminCredentials(): {
  url: string;
  key: string;
  isServiceRole: boolean;
} | null {
  const status = getSupabaseConfigStatus();

  if (!status.cleanUrl) {
    return null;
  }

  // 1. Check for Service Role Key (Required for bypassing Storage RLS securely on server)
  const rawServiceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_KEY;

  if (rawServiceKey && typeof rawServiceKey === 'string' && rawServiceKey.trim().length > 0) {
    let cleanKey = rawServiceKey.trim().replace(/^["']|["']$/g, '').trim();
    if (cleanKey.startsWith('Bearer ')) {
      cleanKey = cleanKey.slice(7).trim();
    }
    if (cleanKey) {
      return {
        url: status.cleanUrl,
        key: cleanKey,
        isServiceRole: true,
      };
    }
  }

  // 2. Fallback to anon key if service role key is not configured
  const rawAnonKey =
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_KEY;

  if (rawAnonKey && typeof rawAnonKey === 'string' && rawAnonKey.trim().length > 0) {
    let cleanKey = rawAnonKey.trim().replace(/^["']|["']$/g, '').trim();
    if (cleanKey.startsWith('Bearer ')) {
      cleanKey = cleanKey.slice(7).trim();
    }
    if (cleanKey) {
      return {
        url: status.cleanUrl,
        key: cleanKey,
        isServiceRole: false,
      };
    }
  }

  return null;
}

/**
 * Returns a configured server-side Supabase client instance.
 */
export function getSupabaseAdminClient(forceNew = false): {
  client: SupabaseClient | null;
  isServiceRole: boolean;
  error?: string;
} {
  const creds = getSupabaseAdminCredentials();

  if (!creds) {
    const status = getSupabaseConfigStatus();
    if (!status.hasUrl) {
      return {
        client: null,
        isServiceRole: false,
        error:
          'SUPABASE_URL is missing. Please configure SUPABASE_URL (e.g. https://<project-ref>.supabase.co) in your environment variables.',
      };
    }
    return {
      client: null,
      isServiceRole: false,
      error:
        'SUPABASE_SERVICE_ROLE_KEY is missing. Please configure SUPABASE_SERVICE_ROLE_KEY in your environment variables to allow server-side uploads.',
    };
  }

  const credsKey = `${creds.url}::${creds.key}`;
  if (!forceNew && adminSupabaseInstance && lastUsedAdminKey === credsKey) {
    return {
      client: adminSupabaseInstance,
      isServiceRole: creds.isServiceRole,
    };
  }

  try {
    adminSupabaseInstance = createClient(creds.url, creds.key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
    lastUsedAdminKey = credsKey;
    return {
      client: adminSupabaseInstance,
      isServiceRole: creds.isServiceRole,
    };
  } catch (err: any) {
    console.error('[Supabase Admin] Failed to initialize Supabase client:', err);
    return {
      client: null,
      isServiceRole: creds.isServiceRole,
      error: `Failed to initialize Supabase client: ${err?.message || 'Unknown error'}`,
    };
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

  const { client: supabase, error: clientErr } = getSupabaseAdminClient();
  if (!supabase) {
    return {
      success: false,
      error: clientErr || 'Supabase admin client not configured for deletion',
    };
  }

  console.log(
    `[Supabase Storage] Deleting previous portrait -> Bucket: "${SUPABASE_FOUNDER_BUCKET}", Object Path: "${relativePath}"`
  );

  try {
    const { error } = await supabase.storage
      .from(SUPABASE_FOUNDER_BUCKET)
      .remove([relativePath]);

    if (error) {
      console.error(
        `[Supabase Storage] Delete error for Bucket: "${SUPABASE_FOUNDER_BUCKET}", Object Path: "${relativePath}":`,
        error
      );
      return {
        success: false,
        error: `Supabase Storage Delete Error for Bucket "${SUPABASE_FOUNDER_BUCKET}", Object Path "${relativePath}": ${error.message}`,
      };
    }

    console.log(`[Supabase Storage] Successfully deleted object: "${relativePath}"`);
    return { success: true, deletedPath: relativePath };
  } catch (err: any) {
    console.error(
      `[Supabase Storage] Unexpected error deleting object "${relativePath}":`,
      err
    );
    return {
      success: false,
      error: err?.message || 'Exception during Supabase Storage deletion',
    };
  }
}

/**
 * Uploads a founder portrait buffer directly to Supabase Storage 'founder-portraits' bucket.
 * Guarantees a strictly valid relative path: "founder/<unique-filename>.<extension>".
 * Uses SUPABASE_SERVICE_ROLE_KEY to bypass storage RLS policies securely on the server.
 */
export async function uploadPortraitToSupabaseStorage(
  buffer: Buffer | Uint8Array,
  fileNameOrExtension?: string | null,
  contentType?: string | null,
  oldPhotoPathOrUrl?: string | null
): Promise<UploadPortraitResult> {
  const creds = getSupabaseAdminCredentials();
  const { client: supabase, isServiceRole, error: initErr } = getSupabaseAdminClient();

  if (!supabase || !creds) {
    return {
      success: false,
      error:
        initErr ||
        'Supabase credentials (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY) are not configured.',
    };
  }

  const bucket = SUPABASE_FOUNDER_BUCKET;

  // Always generate a clean, validated relative path strictly formatted as:
  // "founder/founder-<timestamp>-<random>.<extension>"
  const relativePath = generateFounderStoragePath(fileNameOrExtension);

  // Validate the path satisfies all strict constraints:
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

  // Log pre-upload target details (NEVER log the secret key)
  console.log(
    `[Supabase Storage Server] Preparing upload -> Base URL: "${creds.url}", Bucket: "${bucket}", Relative Path: "${relativePath}", Auth Key Type: ${
      isServiceRole ? 'SUPABASE_SERVICE_ROLE_KEY (RLS bypassed)' : 'ANON_KEY (RLS active)'
    }, Content-Type: "${finalContentType}", Size: ${buffer.length} bytes`
  );

  try {
    // 1. Upload buffer to Supabase Storage 'founder-portraits' bucket
    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(relativePath, buffer, {
        contentType: finalContentType,
        upsert: true,
        cacheControl: '3600',
      });

    if (uploadError) {
      console.error(
        `[Supabase Storage Server] Upload FAILED -> Bucket: "${bucket}", Object Path: "${relativePath}". Error details:`,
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
          error: `Founder portrait upload failed.\nBucket: ${bucket}\nPath: ${relativePath}\nReason: Bucket "${bucket}" not found in Supabase project (${creds.url}). Please ensure the bucket exists and is set to Public in Supabase Storage.`,
        };
      }

      if (
        rawErrorMsg.toLowerCase().includes('row-level security') ||
        rawErrorMsg.toLowerCase().includes('rls') ||
        (uploadError as any).statusCode === 403 ||
        (uploadError as any).statusCode === '403'
      ) {
        if (!isServiceRole) {
          return {
            success: false,
            error: `Founder portrait upload failed.\nBucket: ${bucket}\nPath: ${relativePath}\nReason: Supabase Storage RLS Policy error. The server is missing SUPABASE_SERVICE_ROLE_KEY and attempted upload with an ANON key. Please configure SUPABASE_SERVICE_ROLE_KEY in your hosting environment variables (or Netlify/Cloud settings) so the server can upload securely.`,
          };
        }
        return {
          success: false,
          error: `Founder portrait upload failed.\nBucket: ${bucket}\nPath: ${relativePath}\nReason: Supabase Storage RLS Policy error (${rawErrorMsg}). Please verify that SUPABASE_SERVICE_ROLE_KEY is valid.`,
        };
      }

      return {
        success: false,
        error: `Founder portrait upload failed.\nBucket: ${bucket}\nPath: ${relativePath}\nReason: ${rawErrorMsg}`,
      };
    }

    // 2. Generate the official public URL using Supabase Storage getPublicUrl()
    const { data: publicUrlData } = supabase.storage
      .from(bucket)
      .getPublicUrl(relativePath);

    if (!publicUrlData || !publicUrlData.publicUrl) {
      console.error(
        `[Supabase Storage Server] getPublicUrl returned empty data for Bucket: "${bucket}", Path: "${relativePath}"`
      );
      return {
        success: false,
        error: `Failed to retrieve public URL for Bucket "${bucket}", Path "${relativePath}" from Supabase Storage`,
      };
    }

    const publicUrl = publicUrlData.publicUrl;
    console.log(`[Supabase Storage Server] Upload successful -> Public URL: ${publicUrl}`);

    // 3. If an old photo was provided and is different, clean it up asynchronously
    if (oldPhotoPathOrUrl && typeof oldPhotoPathOrUrl === 'string') {
      const oldRelative = extractRelativeStoragePath(oldPhotoPathOrUrl);
      if (oldRelative && oldRelative !== relativePath) {
        deletePortraitFromSupabaseStorage(oldRelative).catch((delErr) => {
          console.warn('[Supabase Storage Server] Non-blocking cleanup warning:', delErr);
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
    console.error(
      `[Supabase Storage Server] Unexpected exception during upload to Bucket "${bucket}", Path "${relativePath}":`,
      err
    );
    return {
      success: false,
      error:
        err?.message ||
        `Unexpected exception during Supabase Storage upload to "${relativePath}"`,
    };
  }
}
