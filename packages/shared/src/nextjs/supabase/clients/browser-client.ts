import { createBrowserClient } from '@supabase/ssr';

import { getNextjsSupabaseClientConfig } from '@kit/shared/env/nextjs';

import { Database } from '../database.types';

/**
 * @name getSupabaseBrowserClient
 * @description Get a Supabase client for use in the Browser
 */
export function getSupabaseBrowserClient<GenericSchema = Database>() {
  const config = getNextjsSupabaseClientConfig();

  return createBrowserClient<GenericSchema>(config.url, config.anonKey);
}
