import { createBrowserClient } from '@supabase/ssr';

import { Database } from '../database.types';
import { getSupabaseClientConfig } from '@kit/shared/env';

/**
 * @name getSupabaseBrowserClient
 * @description Get a Supabase client for use in the Browser
 */
export function getSupabaseBrowserClient<GenericSchema = Database>() {
  const config = getSupabaseClientConfig();

  return createBrowserClient<GenericSchema>(config.url, config.anonKey);
}
