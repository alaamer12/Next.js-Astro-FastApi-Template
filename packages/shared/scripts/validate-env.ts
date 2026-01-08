#!/usr/bin/env tsx

/**
 * Environment Validation Script
 *
 * This script validates environment variables across all applications
 * using T3-Env schemas. It can be run manually or as part of CI/CD.
 */
import { config } from 'dotenv';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

// Get current directory in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from the shared .env file
config({ path: join(__dirname, '../.env') });

async function validateEnvironments() {
  console.log('🔍 Validating Environment Variables\n');

  const results: Array<{ name: string; valid: boolean; errors?: string[] }> =
    [];

  // Validate base environment
  try {
    console.log('📋 Validating Base Environment...');
    const { baseEnv } = await import('../src/env/index.js');
    console.log('✅ Base environment is valid');
    results.push({ name: 'Base', valid: true });
  } catch (error) {
    console.error('❌ Base environment validation failed:', error.message);
    results.push({ name: 'Base', valid: false, errors: [error.message] });
  }

  // Validate Next.js environment
  try {
    console.log('📋 Validating Next.js Environment...');
    const { nextjsEnv } = await import('../src/env/nextjs.js');
    console.log('✅ Next.js environment is valid');
    results.push({ name: 'Next.js', valid: true });
  } catch (error) {
    console.error('❌ Next.js environment validation failed:', error.message);
    results.push({ name: 'Next.js', valid: false, errors: [error.message] });
  }

  // Validate Astro environment
  try {
    console.log('📋 Validating Astro Environment...');
    const { astroEnv } = await import('../src/env/astro.js');
    console.log('✅ Astro environment is valid');
    results.push({ name: 'Astro', valid: true });
  } catch (error) {
    console.error('❌ Astro environment validation failed:', error.message);
    results.push({ name: 'Astro', valid: false, errors: [error.message] });
  }

  // Validate Supabase key configuration
  try {
    console.log('📋 Validating Supabase Key Configuration...');
    const { validateSupabaseKeys, baseEnv } =
      await import('../src/env/index.js');
    validateSupabaseKeys(baseEnv);
    console.log('✅ Supabase key configuration is valid');
    results.push({ name: 'Supabase Keys', valid: true });
  } catch (error) {
    console.error('❌ Supabase key validation failed:', error.message);
    results.push({
      name: 'Supabase Keys',
      valid: false,
      errors: [error.message],
    });
  }

  // Print summary
  console.log('\n📊 Validation Summary:');
  console.log('─'.repeat(50));

  let allValid = true;
  for (const result of results) {
    const status = result.valid ? '✅' : '❌';
    console.log(
      `${status} ${result.name}: ${result.valid ? 'Valid' : 'Invalid'}`,
    );
    if (!result.valid) {
      allValid = false;
      if (result.errors) {
        result.errors.forEach((error) => console.log(`   - ${error}`));
      }
    }
  }

  console.log('─'.repeat(50));

  if (allValid) {
    console.log('🎉 All environment configurations are valid!');
    process.exit(0);
  } else {
    console.log('💥 Some environment configurations are invalid!');
    console.log('\n💡 Tips:');
    console.log('   - Check your .env files for missing or invalid values');
    console.log(
      '   - Ensure Supabase keys match the IS_LEGACY_KEYS_DISABLED setting',
    );
    console.log('   - Verify URL formats are correct');
    process.exit(1);
  }
}

// Run validation
validateEnvironments().catch((error) => {
  console.error('💥 Validation script failed:', error);
  process.exit(1);
});
