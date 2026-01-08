/**
 * Supabase client for Astro applications
 * Provides both server-side and client-side Supabase instances
 * Supports both new Supabase key naming (publishable, secret) and legacy keys (anon, service_role)
 */
import { type SupabaseClient, createClient } from '@supabase/supabase-js';

import type { Database } from '../database.types';

// Client-side Supabase instance (browser)
let browserClient: SupabaseClient<Database> | null = null;

/**
 * Get Supabase configuration safely for both client and server
 */
function getSupabaseConfig() {
  if (typeof window !== 'undefined') {
    // Client-side: Use import.meta.env (PUBLIC_ variables only)
    // Cast to any to avoid TypeScript issues in shared package
    const env = (import.meta as any).env;
    return {
      url: env?.PUBLIC_SUPABASE_URL || '',
      clientUrl: env?.PUBLIC_SUPABASE_URL || '',
      anonKey: env?.PUBLIC_SUPABASE_ANON_KEY || env?.PUBLIC_SUPABASE_PUBLISHABLE_KEY || '',
      serviceRoleKey: '', // Not available on client side
      keyType: 'legacy' as const,
    };
  } else {
    // Server-side: Import T3-Env configuration
    const { getAstroSupabaseConfig } = require('@kit/shared/env/astro');
    return getAstroSupabaseConfig();
  }
}

/**
 * Get Supabase client for browser use
 * This client uses the anon/publishable key and respects RLS
 */
export function createBrowserClient(): SupabaseClient<Database> {
  if (browserClient) {
    return browserClient;
  }

  const config = getSupabaseConfig();

  browserClient = createClient<Database>(config.clientUrl, config.anonKey, {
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
  const config = getSupabaseConfig();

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
  const config = getSupabaseConfig();

  if (!config.serviceRoleKey) {
    throw new Error('Service role key not available. Admin client can only be used on server side.');
  }

  return createClient<Database>(config.url, config.serviceRoleKey, {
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
