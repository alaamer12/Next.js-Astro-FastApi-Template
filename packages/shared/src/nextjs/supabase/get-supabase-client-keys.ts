import { getNextjsSupabaseConfig } from '@kit/shared/env/nextjs';

/**
 * Returns and validates the Supabase client keys from the centralized environment configuration.
 */
export function getSupabaseClientKeys() {
  const config = getNextjsSupabaseConfig();
  return {
    url: config.clientUrl,
    anonKey: config.anonKey,
  };
}
