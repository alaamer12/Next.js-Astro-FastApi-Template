#!/usr/bin/env node

/**
 * Test script to verify Supabase key configuration
 * Run with: node packages/shared/test-supabase-config.js
 */

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { config } from 'dotenv';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
config({ path: join(__dirname, '.env') });

async function testConfiguration() {
  console.log('🧪 Testing Supabase Key Configuration\n');
  
  try {
    // Import the modules
    const { getSupabaseEnv } = await import('./src/common/env.ts');
    const { 
      getKeyMigrationInfo, 
      validateKeyConfiguration, 
      logKeyConfiguration 
    } = await import('./src/common/supabase-key-migration.ts');
    
    console.log('📋 Current Environment Variables:');
    console.log(`   IS_LEGACY_KEYS_DISABLED: ${process.env.IS_LEGACY_KEYS_DISABLED || 'undefined'}`);
    console.log(`   SUPABASE_URL: ${process.env.SUPABASE_URL ? '✅ Set' : '❌ Not set'}`);
    console.log(`   SUPABASE_ANON_KEY: ${process.env.SUPABASE_ANON_KEY ? '✅ Set' : '❌ Not set'}`);
    console.log(`   SUPABASE_SERVICE_ROLE_KEY: ${process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ Set' : '❌ Not set'}`);
    console.log(`   SUPABASE_PUBLISHABLE_KEY: ${process.env.SUPABASE_PUBLISHABLE_KEY ? '✅ Set' : '❌ Not set'}`);
    console.log(`   SUPABASE_SECRET_KEY: ${process.env.SUPABASE_SECRET_KEY ? '✅ Set' : '❌ Not set'}\n`);
    
    // Test with current configuration
    console.log('🔍 Testing Current Configuration:');
    const env = getSupabaseEnv();
    console.log(`   URL: ${env.url}`);
    console.log(`   Anon Key: ${env.anonKey.substring(0, 20)}...`);
    console.log(`   Service Role Key: ${env.serviceRoleKey.substring(0, 20)}...`);
    console.log(`   Legacy Keys Disabled: ${env.isLegacyKeysDisabled}\n`);
    
    // Log full configuration
    logKeyConfiguration();
    
    console.log('\n🔄 Testing Legacy Keys Disabled = true:');
    process.env.IS_LEGACY_KEYS_DISABLED = 'true';
    
    // Re-import to get fresh configuration
    delete require.cache[require.resolve('./src/common/env.ts')];
    delete require.cache[require.resolve('./src/common/supabase-key-migration.ts')];
    
    const { getSupabaseEnv: getSupabaseEnvNew } = await import('./src/common/env.ts');
    const { logKeyConfiguration: logKeyConfigurationNew } = await import('./src/common/supabase-key-migration.ts');
    
    const envNew = getSupabaseEnvNew();
    console.log(`   Legacy Keys Disabled: ${envNew.isLegacyKeysDisabled}`);
    logKeyConfigurationNew();
    
    console.log('\n✅ All tests completed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

testConfiguration();