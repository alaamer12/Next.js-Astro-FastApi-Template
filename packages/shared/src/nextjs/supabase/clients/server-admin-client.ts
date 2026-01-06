import 'server-only';

import { createClient } from '@supabase/supabase-js';

import { Database } from '../database.types';
import { getSupabaseClientConfig, getSupabaseServiceRoleKey } from '@kit/shared/env';

/**
 * @name getSupabaseServerAdminClient
 * @description Get a Supabase client for use in the Server with admin access to the database.
 */
export function getSupabaseServerAdminClient<GenericSchema = Database>() {
  if (process.env.NODE_ENV !== 'production') {
    console.warn(
      `[Dev Only] This is a simple warning to let you know you are using the Supabase Service Role. Make sure it's the right call.`,
    );
  }

  const config = getSupabaseClientConfig();

  return createClient<GenericSchema>(config.url, getSupabaseServiceRoleKey(), {
    auth: {
      persistSession: false,
      detectSessionInUrl: false,
      autoRefreshToken: false,
    },
  });
}
