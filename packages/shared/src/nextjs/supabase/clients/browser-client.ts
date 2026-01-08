import { createBrowserClient } from '@supabase/ssr';

import { getNextjsSupabaseConfig } from '@kit/shared/env/nextjs';

import { Database } from '../database.types';

/**
 * @name getSupabaseBrowserClient
 * @description Get a Supabase client for use in the Browser
 */
export function getSupabaseBrowserClient<GenericSchema = Database>() {
  const config = getNextjsSupabaseConfig();

  return createBrowserClient<GenericSchema>(config.clientUrl, config.anonKey);
}
