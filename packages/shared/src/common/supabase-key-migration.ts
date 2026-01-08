/**
 * Supabase Key Migration Utilities
 *
 * This module provides utilities to help with the migration from legacy Supabase keys
 * (anon, service_role) to the new naming convention (publishable, secret).
 */
import { baseEnv, getSupabaseKeys } from '../env';

export interface KeyMigrationInfo {
  isLegacyKeysDisabled: boolean;
  keyType: 'legacy' | 'new';
  publicKeyName: 'anon' | 'publishable';
  secretKeyName: 'service_role' | 'secret';
  recommendations: string[];
}

/**
 * Get information about the current key configuration and migration status
 */
export function getKeyMigrationInfo(): KeyMigrationInfo {
  const keys = getSupabaseKeys(baseEnv);
  const isLegacyDisabled = baseEnv.IS_LEGACY_KEYS_DISABLED;

  const recommendations: string[] = [];

  if (!isLegacyDisabled) {
    recommendations.push(
      'Consider migrating to new Supabase key naming convention',
      'Set IS_LEGACY_KEYS_DISABLED=true to use publishable/secret keys',
      'Update your environment variables to use SUPABASE_PUBLISHABLE_KEY and SUPABASE_SECRET_KEY',
    );
  } else {
    recommendations.push(
      'You are using the new Supabase key naming convention',
      'Ensure all environment variables use SUPABASE_PUBLISHABLE_KEY and SUPABASE_SECRET_KEY',
      'Legacy key names (SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY) will be ignored',
    );
  }

  return {
    isLegacyKeysDisabled: isLegacyDisabled,
    keyType: keys.keyType,
    publicKeyName: keys.keyType === 'new' ? 'publishable' : 'anon',
    secretKeyName: keys.keyType === 'new' ? 'secret' : 'service_role',
    recommendations,
  };
}

/**
 * Validate that the correct environment variables are set based on the configuration
 */
export function validateKeyConfiguration(): {
  isValid: boolean;
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];

  try {
    const keys = getSupabaseKeys(baseEnv);
    const isLegacyDisabled = baseEnv.IS_LEGACY_KEYS_DISABLED;

    if (isLegacyDisabled) {
      // Check for new key naming
      if (
        !process.env.SUPABASE_PUBLISHABLE_KEY &&
        !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
      ) {
        errors.push(
          'SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY is required when IS_LEGACY_KEYS_DISABLED=true',
        );
      }

      if (!process.env.SUPABASE_SECRET_KEY) {
        errors.push(
          'SUPABASE_SECRET_KEY is required when IS_LEGACY_KEYS_DISABLED=true',
        );
      }

      // Warn about legacy keys being ignored
      if (
        process.env.SUPABASE_ANON_KEY ||
        process.env.SUPABASE_SERVICE_ROLE_KEY
      ) {
        warnings.push(
          'Legacy keys (SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY) are being ignored because IS_LEGACY_KEYS_DISABLED=true',
        );
      }
    } else {
      // Check for legacy key naming
      if (
        !process.env.SUPABASE_ANON_KEY &&
        !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
        !process.env.SUPABASE_PUBLISHABLE_KEY &&
        !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
      ) {
        errors.push(
          'Either legacy keys (SUPABASE_ANON_KEY) or new keys (SUPABASE_PUBLISHABLE_KEY) must be set',
        );
      }

      if (
        !process.env.SUPABASE_SERVICE_ROLE_KEY &&
        !process.env.SUPABASE_SECRET_KEY
      ) {
        errors.push(
          'Either SUPABASE_SERVICE_ROLE_KEY or SUPABASE_SECRET_KEY must be set',
        );
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  } catch (error) {
    return {
      isValid: false,
      errors: [`Environment validation failed: ${error}`],
      warnings,
    };
  }
}

/**
 * Log the current key configuration for debugging
 */
export function logKeyConfiguration(): void {
  if (process.env.NODE_ENV === 'production') {
    return; // Don't log in production
  }

  const info = getKeyMigrationInfo();
  const validation = validateKeyConfiguration();

  console.log('🔑 Supabase Key Configuration:');
  console.log(`   Key Type: ${info.keyType}`);
  console.log(`   Public Key: ${info.publicKeyName}`);
  console.log(`   Secret Key: ${info.secretKeyName}`);
  console.log(`   Legacy Keys Disabled: ${info.isLegacyKeysDisabled}`);

  if (validation.warnings.length > 0) {
    console.warn('⚠️  Warnings:');
    validation.warnings.forEach((warning) => console.warn(`   - ${warning}`));
  }

  if (validation.errors.length > 0) {
    console.error('❌ Errors:');
    validation.errors.forEach((error) => console.error(`   - ${error}`));
  } else {
    console.log('✅ Configuration is valid');
  }

  console.log('💡 Recommendations:');
  info.recommendations.forEach((rec) => console.log(`   - ${rec}`));
}
