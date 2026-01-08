import { getNextjsSupabaseClientConfig } from '@kit/shared/env/nextjs';

/**
 * Returns and validates the Supabase client keys from the centralized environment configuration.
 * This function is safe to use on both client and server side.
 */
export function getSupabaseClientKeys() {
  const config = getNextjsSupabaseClientConfig();
  return {
    url: config.url,
    anonKey: config.anonKey,
  };
}
