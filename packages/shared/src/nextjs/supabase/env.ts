/**
 * Centralized Supabase environment configuration
 * This module manages all Supabase-related environment variables
 * and provides a single source of truth for Supabase configuration
 * Supports both new Supabase key naming (publishable, secret) and legacy keys (anon, service_role)
 */

import { z } from 'zod';

const supabaseEnvSchema = z.object({
  url: z.string().url('Invalid Supabase URL'),
  publishableKey: z.string().min(1, 'Supabase publishable/anon key is required'),
  secretKey: z.string().min(1, 'Supabase secret/service role key is required'),
  isLegacyKeysDisabled: z.boolean().default(false),
});

/**
 * Check if legacy keys are disabled
 */
function isLegacyKeysDisabled(): boolean {
  const flag = process.env.IS_LEGACY_KEYS_DISABLED;
  return flag === 'true' || flag === '1';
}

/**
 * Get Supabase client configuration from environment variables
 * This function centralizes all environment variable access for Supabase
 * Supports both new and legacy key naming conventions
 */
export function getSupabaseEnv() {
  // URL is consistent across both naming conventions
  const url = 
    process.env.SUPABASE_URL || 
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  const legacyDisabled = isLegacyKeysDisabled();
  
  let publishableKey: string | undefined;
  let secretKey: string | undefined;

  if (legacyDisabled) {
    // Use new key naming convention
    publishableKey = 
      process.env.SUPABASE_PUBLISHABLE_KEY || 
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    
    secretKey = process.env.SUPABASE_SECRET_KEY;
  } else {
    // Use legacy key naming convention with fallback to new names
    publishableKey = 
      process.env.SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.SUPABASE_PUBLISHABLE_KEY || 
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    
    secretKey = 
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.SUPABASE_SECRET_KEY;
  }

  return supabaseEnvSchema.parse({
    url,
    publishableKey,
    secretKey,
    isLegacyKeysDisabled: legacyDisabled,
  });
}

/**
 * Get Supabase service role key (admin access)
 * Use with caution - this key bypasses RLS
 */
export function getSupabaseServiceRoleKey(): string {
  const env = getSupabaseEnv();
  return env.secretKey;
}

/**
 * Get Supabase client keys for browser/public use
 */
export function getSupabaseClientKeys() {
  const env = getSupabaseEnv();
  return {
    url: env.url,
    anonKey: env.publishableKey, // Keep anonKey for backward compatibility
    publishableKey: env.publishableKey, // New naming
  };
}

/**
 * Development warning for service role key usage
 */
export function warnServiceRoleKeyUsage() {
  if (process.env.NODE_ENV !== 'production') {
    const env = getSupabaseEnv();
    const keyType = env.isLegacyKeysDisabled ? 'Secret Key' : 'Service Role Key';
    console.warn(
      `[Dev Only] This is a simple warning to let you know you are using the Supabase ${keyType}. Make sure it's the right call.`,
    );
  }
}

/**
 * Get information about the current key configuration
 */
export function getSupabaseKeyInfo() {
  const env = getSupabaseEnv();
  return {
    isLegacyKeysDisabled: env.isLegacyKeysDisabled,
    keyType: env.isLegacyKeysDisabled ? 'new' : 'legacy',
    publicKeyName: env.isLegacyKeysDisabled ? 'publishable' : 'anon',
    secretKeyName: env.isLegacyKeysDisabled ? 'secret' : 'service_role',
  };
}