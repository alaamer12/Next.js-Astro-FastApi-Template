#!/usr/bin/env tsx

/**
 * Environment Configuration Test Script
 *
 * This script tests the environment configuration with different scenarios
 * to ensure both legacy and new key naming conventions work correctly.
 */
import { config } from 'dotenv';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

// Get current directory in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
config({ path: join(__dirname, '../.env') });

async function testEnvironmentConfigurations() {
  console.log('🧪 Testing Environment Configurations\n');

  // Test 1: Current configuration
  console.log('📋 Test 1: Current Configuration');
  console.log('─'.repeat(40));

  try {
    const { baseEnv, getSupabaseKeys } = await import('../src/env/index.js');
    const keys = getSupabaseKeys(baseEnv);

    console.log(`✅ Environment loaded successfully`);
    console.log(`   URL: ${keys.url}`);
    console.log(`   Key Type: ${keys.keyType}`);
    
    if (keys.keyType === 'new') {
      console.log(`   Client Key: Publishable Key (${keys.clientKey.substring(0, 20)}...)`);
      console.log(`   Service Key: Secret Key (${keys.serviceKey.substring(0, 20)}...)`);
    } else {
      console.log(`   Client Key: Anon Key (${keys.clientKey.substring(0, 20)}...)`);
      console.log(`   Service Key: Service Role Key (${keys.serviceKey.substring(0, 20)}...)`);
    }
    
    console.log(`   Legacy Keys Disabled: ${baseEnv.IS_LEGACY_KEYS_DISABLED}`);
  } catch (error) {
    console.error(`❌ Test failed: ${error.message}`);
  }

  console.log('\n');

  // Test 2: Next.js configuration
  console.log('📋 Test 2: Next.js Configuration');
  console.log('─'.repeat(40));

  try {
    const { nextjsEnv, getNextjsSupabaseConfig } =
      await import('../src/env/nextjs.js');
    const config = getNextjsSupabaseConfig();

    console.log(`✅ Next.js environment loaded successfully`);
    console.log(`   Server URL: ${config.url}`);
    console.log(`   Client URL: ${config.clientUrl}`);
    console.log(`   Key Type: ${config.keyType}`);
    
    if (config.keyType === 'new') {
      console.log(`   Client Key: Publishable Key (${config.clientKey.substring(0, 20)}...)`);
      console.log(`   Service Key: Secret Key (${config.serviceKey.substring(0, 20)}...)`);
    } else {
      console.log(`   Client Key: Anon Key (${config.clientKey.substring(0, 20)}...)`);
      console.log(`   Service Key: Service Role Key (${config.serviceKey.substring(0, 20)}...)`);
    }
    
    console.log(
      `   Site URL: ${process.env.NEXT_PUBLIC_SITE_URL || 'Not set'}`,
    );
    console.log(
      `   Product Name: ${process.env.NEXT_PUBLIC_PRODUCT_NAME || 'Not set'}`,
    );
  } catch (error) {
    console.error(`❌ Test failed: ${error.message}`);
  }

  console.log('\n');

  // Test 3: Astro configuration
  console.log('📋 Test 3: Astro Configuration');
  console.log('─'.repeat(40));

  try {
    const { astroEnv, getAstroSupabaseConfig } =
      await import('../src/env/astro.js');
    const config = getAstroSupabaseConfig();

    console.log(`✅ Astro environment loaded successfully`);
    console.log(`   Server URL: ${config.url}`);
    console.log(`   Client URL: ${config.clientUrl}`);
    console.log(`   Key Type: ${config.keyType}`);
    
    if (config.keyType === 'new') {
      console.log(`   Client Key: Publishable Key (${config.clientKey.substring(0, 20)}...)`);
      console.log(`   Service Key: Secret Key (${config.serviceKey.substring(0, 20)}...)`);
    } else {
      console.log(`   Client Key: Anon Key (${config.clientKey.substring(0, 20)}...)`);
      console.log(`   Service Key: Service Role Key (${config.serviceKey.substring(0, 20)}...)`);
    }
    
    console.log(`   App Name: ${process.env.PUBLIC_APP_NAME || 'Not set'}`);
  } catch (error) {
    console.error(`❌ Test failed: ${error.message}`);
  }

  console.log('\n');

  // Test 4: Environment variable presence
  console.log('📋 Test 4: Environment Variable Presence');
  console.log('─'.repeat(40));

  const envVars = [
    'SUPABASE_URL',
    'SUPABASE_ANON_KEY',
    'SUPABASE_SERVICE_ROLE_KEY',
    'SUPABASE_PUBLISHABLE_KEY',
    'SUPABASE_SECRET_KEY',
    'IS_LEGACY_KEYS_DISABLED',
    'NODE_ENV',
    'APP_NAME',
  ];

  envVars.forEach((varName) => {
    const value = process.env[varName];
    const status = value ? '✅' : '❌';
    const displayValue = value
      ? value.length > 20
        ? `${value.substring(0, 20)}...`
        : value
      : 'Not set';
    console.log(`   ${status} ${varName}: ${displayValue}`);
  });

  console.log('\n');

  // Test 5: Key configuration validation
  console.log('📋 Test 5: Key Configuration Validation');
  console.log('─'.repeat(40));

  try {
    const { validateSupabaseKeys, baseEnv } =
      await import('../src/env/index.js');
    validateSupabaseKeys(baseEnv);
    console.log('✅ Supabase key configuration is valid');

    // Show which keys are being used
    const isLegacyDisabled = baseEnv.IS_LEGACY_KEYS_DISABLED;
    if (isLegacyDisabled) {
      console.log('   Using new key naming (publishable/secret)');
      console.log(
        `   ✅ SUPABASE_PUBLISHABLE_KEY: ${baseEnv.SUPABASE_PUBLISHABLE_KEY ? 'Set' : 'Not set'}`,
      );
      console.log(
        `   ✅ SUPABASE_SECRET_KEY: ${baseEnv.SUPABASE_SECRET_KEY ? 'Set' : 'Not set'}`,
      );
    } else {
      console.log('   Using legacy key naming (anon/service_role)');
      console.log(
        `   ✅ SUPABASE_ANON_KEY: ${baseEnv.SUPABASE_ANON_KEY ? 'Set' : 'Not set'}`,
      );
      console.log(
        `   ✅ SUPABASE_SERVICE_ROLE_KEY: ${baseEnv.SUPABASE_SERVICE_ROLE_KEY ? 'Set' : 'Not set'}`,
      );
    }
  } catch (error) {
    console.error(`❌ Validation failed: ${error.message}`);
  }

  console.log('\n🎉 Environment configuration tests completed!');
}

// Run tests
testEnvironmentConfigurations().catch((error) => {
  console.error('💥 Test script failed:', error);
  process.exit(1);
});
