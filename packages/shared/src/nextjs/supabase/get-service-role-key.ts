import 'server-only';

import { getNextjsSupabaseConfig } from '@kit/shared/env/nextjs';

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
    const config = getNextjsSupabaseConfig();
    return config.serviceRoleKey;
  } catch (error) {
    const message =
      'Invalid Supabase Service Role/Secret Key. Please add the appropriate environment variable:\n' +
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
  if (process.env.NODE_ENV !== 'production') {
    const config = getNextjsSupabaseConfig();
    const keyType =
      config.keyType === 'new' ? 'Secret Key' : 'Service Role Key';
    console.warn(
      `[Dev Only] This is a simple warning to let you know you are using the Supabase ${keyType}. Make sure it's the right call.`,
    );
  }
}
