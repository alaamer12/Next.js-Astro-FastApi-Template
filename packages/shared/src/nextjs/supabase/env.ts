/**
 * Centralized Supabase environment configuration
 * This module manages all Supabase-related environment variables
 * and provides a single source of truth for Supabase configuration
 */

import { z } from 'zod';

const supabaseEnvSchema = z.object({
  url: z.string().url('Invalid Supabase URL'),
  publishableKey: z.string().min(1, 'Supabase publishable key is required'),
  secretKey: z.string().min(1, 'Supabase secret key is required'),
});

/**
 * Get Supabase client configuration from environment variables
 * This function centralizes all environment variable access for Supabase
 */
export function getSupabaseEnv() {
  // Try new environment variable names first, fall back to legacy names
  const url = 
    process.env.SUPABASE_URL || 
    process.env.NEXT_PUBLIC_SUPABASE_URL;
    
  const publishableKey = 
    process.env.SUPABASE_PUBLISHABLE_KEY || 
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    
  const secretKey = 
    process.env.SUPABASE_SECRET_KEY || 
    process.env.SUPABASE_SERVICE_ROLE_KEY;

  return supabaseEnvSchema.parse({
    url,
    publishableKey,
    secretKey,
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
    anonKey: env.publishableKey,
  };
}

/**
 * Development warning for service role key usage
 */
export function warnServiceRoleKeyUsage() {
  if (process.env.NODE_ENV !== 'production') {
    console.warn(
      `[Dev Only] This is a simple warning to let you know you are using the Supabase Service Role. Make sure it's the right call.`,
    );
  }
}