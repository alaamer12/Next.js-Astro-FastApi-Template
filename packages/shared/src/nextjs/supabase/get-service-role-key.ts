import 'server-only';

import { getSupabaseServiceRoleKey, warnServiceRoleKeyUsage as envWarnUsage } from './env';

/**
 * @name getServiceRoleKey
 * @description Get the Supabase Service Role Key from centralized environment configuration.
 * ONLY USE IN SERVER-SIDE CODE. DO NOT EXPOSE THIS TO CLIENT-SIDE CODE.
 * 
 * This function works with both legacy (service_role) and new (secret) key naming conventions
 * based on the IS_LEGACY_KEYS_DISABLED environment variable.
 */
export function getServiceRoleKey() {
  try {
    return getSupabaseServiceRoleKey();
  } catch (error) {
    const message = 'Invalid Supabase Service Role/Secret Key. Please add the appropriate environment variable:\n' +
      '- For legacy keys: SUPABASE_SERVICE_ROLE_KEY\n' +
      '- For new keys: SUPABASE_SECRET_KEY\n' +
      '- Set IS_LEGACY_KEYS_DISABLED=true to use new key naming';
    throw new Error(message);
  }
}

/**
 * Displays a warning message if the Supabase Service Role is being used.
 */
export function warnServiceRoleKeyUsage() {
  envWarnUsage();
}
