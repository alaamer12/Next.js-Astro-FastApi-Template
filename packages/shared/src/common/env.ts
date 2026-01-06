/**
 * Centralized environment configuration for SNDUK
 * This module manages all environment variables across all apps
 */

import { z } from 'zod';

// Supabase environment schema
const supabaseEnvSchema = z.object({
  url: z.string().url('Invalid Supabase URL'),
  anonKey: z.string().min(1, 'Supabase anon key is required'),
  serviceRoleKey: z.string().min(1, 'Supabase service role key is required'),
});

// App environment schema
const appEnvSchema = z.object({
  nodeEnv: z.enum(['development', 'production', 'test']).default('development'),
  appName: z.string().default('SNDUK'),
});

/**
 * Get Supabase configuration from environment variables
 * Works in both Node.js and browser environments
 */
export function getSupabaseEnv() {
  const url = process.env.SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;

  return supabaseEnvSchema.parse({
    url,
    anonKey,
    serviceRoleKey,
  });
}

/**
 * Get app configuration from environment variables
 */
export function getAppEnv() {
  return appEnvSchema.parse({
    nodeEnv: process.env.NODE_ENV,
    appName: process.env.APP_NAME || process.env.PUBLIC_APP_NAME,
  });
}

export function validateEnv() {
  try {
    const supabase = getSupabaseEnv();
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
  const env = getSupabaseEnv();
  return {
    url: env.url,
    anonKey: env.anonKey,
  };
}

/**
 * Get Supabase service role key (admin access)
 * Use with caution - this key bypasses RLS
 */
export function getSupabaseServiceRoleKey(): string {
  const env = getSupabaseEnv();
  return env.serviceRoleKey;
}