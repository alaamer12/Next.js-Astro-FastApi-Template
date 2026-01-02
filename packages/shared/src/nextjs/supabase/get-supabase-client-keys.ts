import { getSupabaseClientKeys as getEnvKeys } from './env';

/**
 * Returns and validates the Supabase client keys from the centralized environment configuration.
 */
export function getSupabaseClientKeys() {
  const env = getEnvKeys();
  return {
    url: env.url,
    anonKey: env.anonKey,
  };
}
