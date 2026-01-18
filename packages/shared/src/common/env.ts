/**
 * Centralized environment configuration for myproject
 * This module manages all environment variables across all apps
 * Supports both new Supabase key naming (publishable, secret) and legacy keys (anon, service_role)
 *
 * @deprecated Use @kit/shared/env instead for type-safe environment variables
 */
import { z } from 'zod';

import { baseEnv, getSupabaseKeys } from '../env';

// Re-export the new environment configuration
export { baseEnv as env, getSupabaseKeys } from '../env';

// App environment schema
const appEnvSchema = z.object({
  nodeEnv: z.enum(['development', 'production', 'test']).default('development'),
  appName: z.string().default('myproject'),
});

// Legacy functions for backward compatibility
export function getSupabaseEnv() {
  return getSupabaseKeys(baseEnv);
}

export function getAppEnv() {
  return appEnvSchema.parse({
    nodeEnv: process.env.NODE_ENV,
    appName: process.env.APP_NAME || process.env.PUBLIC_APP_NAME,
  });
}

export function validateEnv() {
  try {
    const supabase = getSupabaseKeys(baseEnv);
    const app = getAppEnv();

    return {
      supabase,
      app,
      isValid: true,
    };
  } catch (error) {
    console.error('Environment validation failed:', error);
    return {
      supabase: null,
      app: null,
      isValid: false,
      error,
    };
  }
}

/**
 * Get Supabase client configuration for public use
 */
export function getSupabaseClientConfig() {
  const keys = getSupabaseKeys(baseEnv);
  return {
    url: keys.url,
    anonKey: keys.anonKey,
  };
}

/**
 * Get Supabase service role key (admin access)
 * Use with caution - this key bypasses RLS
 */
export function getSupabaseServiceRoleKey(): string {
  const keys = getSupabaseKeys(baseEnv);
  return keys.serviceRoleKey;
}
