/**
 * Supabase client for Astro applications
 * Provides both server-side and client-side Supabase instances
 * Supports both new Supabase key naming (publishable, secret) and legacy keys (anon, service_role)
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getSupabaseClientConfig, getSupabaseServiceRoleKey } from '@kit/shared/env';
import type { Database } from '../database.types';

// Client-side Supabase instance (browser)
let browserClient: SupabaseClient<Database> | null = null;

/**
 * Get Supabase client for browser use
 * This client uses the anon/publishable key and respects RLS
 */
export function createBrowserClient(): SupabaseClient<Database> {
  if (browserClient) {
    return browserClient;
  }

  const config = getSupabaseClientConfig();
  
  browserClient = createClient<Database>(config.url, config.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });

  return browserClient;
}

/**
 * Get Supabase client for server use
 * This client uses the anon/publishable key and respects RLS
 */
export function createServerClient(): SupabaseClient<Database> {
  const config = getSupabaseClientConfig();
  
  return createClient<Database>(config.url, config.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

/**
 * Get Supabase admin client (service role/secret key)
 * This client bypasses RLS - use with caution!
 */
export function createAdminClient(): SupabaseClient<Database> {
  const config = getSupabaseClientConfig();
  const serviceRoleKey = getSupabaseServiceRoleKey();
  
  return createClient<Database>(config.url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

/**
 * Default export for convenience
 */
export const supabase = createBrowserClient();