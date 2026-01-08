import { createBrowserClient } from '@supabase/ssr';

import { Database } from '../database.types';
import { getNextjsSupabaseConfig } from '@kit/shared/env/nextjs';

/**
 * @name getSupabaseBrowserClient
 * @description Get a Supabase client for use in the Browser
 */
export function getSupabaseBrowserClient<GenericSchema = Database>() {
  const config = getNextjsSupabaseConfig();

  return createBrowserClient<GenericSchema>(config.clientUrl, config.anonKey);
}
