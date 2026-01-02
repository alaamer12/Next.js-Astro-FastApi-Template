#!/usr/bin/env node

/**
 * Sync environment variables from shared package to apps
 * This script ensures apps have their own configuration without Supabase variables
 * ALL Supabase configuration is managed exclusively by @kit/shared package
 */

import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

function syncWebAppEnvironments() {
  const webAppPath = join(__dirname, '../../../apps/web');
  
  // .env.local - Default web app configuration (NO SUPABASE)
  const webEnvLocal = `# Web App Environment Variables
# This file contains app-specific environment variables
# Supabase configuration is managed by @kit/shared package

# App-specific configuration
NEXT_PUBLIC_PRODUCT_NAME=SNDUK
NEXT_PUBLIC_SITE_URL=http://localhost:3000
`;

  // .env.development - Development configuration (NO SUPABASE)
  const webEnvDev = `# Web App Environment Variables (development)
# This file contains app-specific environment variables
# Supabase configuration is managed by @kit/shared package

# App-specific configuration
NEXT_PUBLIC_PRODUCT_NAME=SNDUK Dev
NEXT_PUBLIC_SITE_URL=http://localhost:3000
`;

  // .env.test - Test configuration (NO SUPABASE)
  const webEnvTest = `# Web App Environment Variables (test)
# This file contains app-specific environment variables
# Supabase configuration is managed by @kit/shared package

# App-specific configuration
NEXT_PUBLIC_PRODUCT_NAME=SNDUK Test
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_CI=true
`;

  // .env.production - Production configuration (NO SUPABASE)
  const webEnvProd = `# Web App Environment Variables (production)
# This file contains app-specific environment variables
# Supabase configuration is managed by @kit/shared package

# App-specific configuration
NEXT_PUBLIC_PRODUCT_NAME=SNDUK
NEXT_PUBLIC_SITE_URL=https://your-domain.com
`;

  // writeFileSync(join(webAppPath, '.env.local'), webEnvLocal);
  // writeFileSync(join(webAppPath, '.env.development'), webEnvDev);
  writeFileSync(join(webAppPath, '.env.test'), webEnvTest);
  writeFileSync(join(webAppPath, '.env.production'), webEnvProd);
  
  console.log('✅ Synced web app environment files (NO Supabase variables)');
}

function syncAdminAppEnvironments() {
  const adminAppPath = join(__dirname, '../../../apps/admin');
  
  // .env - Default admin app configuration (NO SUPABASE)
  const adminEnv = `# Admin App Environment Variables
# This file contains admin app-specific environment variables
# Supabase configuration is managed by @kit/shared package

# Admin app specific configuration
PUBLIC_APP_NAME=SNDUK Admin
`;

  // .env.development - Development configuration (NO SUPABASE)
  const adminEnvDev = `# Admin App Environment Variables (development)
# This file contains admin app-specific environment variables
# Supabase configuration is managed by @kit/shared package

# Admin app specific configuration
PUBLIC_APP_NAME=SNDUK Admin Dev
`;

  // .env.test - Test configuration (NO SUPABASE)
  const adminEnvTest = `# Admin App Environment Variables (test)
# This file contains admin app-specific environment variables
# Supabase configuration is managed by @kit/shared package

# Admin app specific configuration
PUBLIC_APP_NAME=SNDUK Admin Test
`;

  // .env.production - Production configuration (NO SUPABASE)
  const adminEnvProd = `# Admin App Environment Variables (production)
# This file contains admin app-specific environment variables
# Supabase configuration is managed by @kit/shared package

# Admin app specific configuration
PUBLIC_APP_NAME=SNDUK Admin
`;

  writeFileSync(join(adminAppPath, '.env'), adminEnv);
  writeFileSync(join(adminAppPath, '.env.development'), adminEnvDev);
  writeFileSync(join(adminAppPath, '.env.test'), adminEnvTest);
  writeFileSync(join(adminAppPath, '.env.production'), adminEnvProd);
  
  console.log('✅ Synced admin app environment files (NO Supabase variables)');
}

function main() {
  console.log('🔄 Syncing app environment files...');
  console.log('📝 Note: NO Supabase variables will be added to app files');
  console.log('🎯 All Supabase configuration is managed by @kit/shared package');
  
  syncWebAppEnvironments();
  syncAdminAppEnvironments();
  
  console.log('✨ Environment file sync complete!');
  console.log('🚫 Apps contain ZERO Supabase environment variables');
  console.log('📖 See packages/shared/SUPABASE_CONFIG.md for more information.');
}

main();