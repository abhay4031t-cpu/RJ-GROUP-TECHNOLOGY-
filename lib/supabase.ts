import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Lazy singleton client instances
let supabaseInstance: SupabaseClient | null = null;

export function getSupabaseCredentials(): { url: string; key: string } | null {
  const url =
    process.env.VITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL;

  const key =
    process.env.VITE_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_KEY;

  if (!url || !key) {
    return null;
  }

  return { url: url.trim(), key: key.trim() };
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
    console.error('Failed to initialize Supabase client:', err);
    return null;
  }
}

export const SUPABASE_FOUNDER_BUCKET = 'founder-portraits';

export interface UploadPortraitResult {
  success: boolean;
  publicUrl?: string;
  error?: string;
}

/**
 * Uploads a founder portrait buffer directly to Supabase Storage 'founder-portraits' bucket.
 */
export async function uploadPortraitToSupabaseStorage(
  buffer: Buffer | Uint8Array,
  fileName: string,
  contentType: string
): Promise<UploadPortraitResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      success: false,
      error: 'Supabase credentials not configured (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY).',
    };
  }

  try {
    // 1. Try to upload the object with upsert: true
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(SUPABASE_FOUNDER_BUCKET)
      .upload(fileName, buffer, {
        contentType,
        upsert: true,
      });

    if (uploadError) {
      console.warn('Supabase storage upload error:', uploadError);
      
      // If bucket does not exist, try to create it if allowed
      if (uploadError.message?.toLowerCase().includes('bucket not found') || (uploadError as any).statusCode === '404') {
        const { error: createBucketError } = await supabase.storage.createBucket(SUPABASE_FOUNDER_BUCKET, {
          public: true,
          fileSizeLimit: 10 * 1024 * 1024,
          allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif'],
        });

        if (!createBucketError) {
          // Retry upload once after bucket creation
          const { error: retryError } = await supabase.storage
            .from(SUPABASE_FOUNDER_BUCKET)
            .upload(fileName, buffer, {
              contentType,
              upsert: true,
            });

          if (retryError) {
            return { success: false, error: retryError.message };
          }
        } else {
          return { success: false, error: `Bucket error: ${uploadError.message}. Please create the 'founder-portraits' public bucket in Supabase dashboard.` };
        }
      } else {
        return { success: false, error: uploadError.message };
      }
    }

    // 2. Obtain the permanent public URL
    const { data: publicUrlData } = supabase.storage
      .from(SUPABASE_FOUNDER_BUCKET)
      .getPublicUrl(fileName);

    if (!publicUrlData || !publicUrlData.publicUrl) {
      return { success: false, error: 'Failed to generate public URL from Supabase Storage' };
    }

    return {
      success: true,
      publicUrl: publicUrlData.publicUrl,
    };
  } catch (err: any) {
    console.error('Error uploading to Supabase Storage:', err);
    return {
      success: false,
      error: err?.message || 'Unexpected error during Supabase storage upload',
    };
  }
}
