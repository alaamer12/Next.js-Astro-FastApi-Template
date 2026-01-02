import 'server-only';

import { getSupabaseServiceRoleKey, warnServiceRoleKeyUsage as envWarnUsage } from './env';

const message =
  'Invalid Supabase Service Role Key. Please add the environment variable SUPABASE_SERVICE_ROLE_KEY or SUPABASE_SECRET_KEY.';

/**
 * @name getServiceRoleKey
 * @description Get the Supabase Service Role Key from centralized environment configuration.
 * ONLY USE IN SERVER-SIDE CODE. DO NOT EXPOSE THIS TO CLIENT-SIDE CODE.
 */
export function getServiceRoleKey() {
  try {
    return getSupabaseServiceRoleKey();
  } catch (error) {
    throw new Error(message);
  }
}

/**
 * Displays a warning message if the Supabase Service Role is being used.
 */
export function warnServiceRoleKeyUsage() {
  envWarnUsage();
}
