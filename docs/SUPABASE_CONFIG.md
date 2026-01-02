# Centralized Supabase Configuration

This document explains how Supabase configuration is now centralized in the `@kit/shared` package.

## Overview

All Supabase-related environment variables and configuration are now managed centrally in the `@kit/shared` package. This provides:

- **Single source of truth** for Supabase configuration
- **Separation of concerns** - apps don't need to know Supabase details
- **Easier maintenance** - update configuration in one place
- **Better security** - centralized environment variable management
- **Environment consistency** - same configuration across dev, test, and production

## Environment Variables Structure

### Shared Package Environment Files

The Supabase configuration is centralized in the shared package with environment-specific files:

- `packages/shared/.env` - Default/production configuration
- `packages/shared/.env.development` - Local development (when running `supabase start`)
- `packages/shared/.env.test` - Test environment configuration
- `packages/shared/.env.production` - Production environment configuration

**Example (`packages/shared/.env`):**
```env
# Primary Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=your_publishable_key
SUPABASE_SECRET_KEY=your_secret_key

# Legacy compatibility (automatically set)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_publishable_key
SUPABASE_SERVICE_ROLE_KEY=your_secret_key
```

### App Environment Files (Auto-Generated)

Apps have their own environment files that are **automatically generated** from the shared configuration:

**Web App:**
- `apps/web/.env.local` - Generated from `packages/shared/.env`
- `apps/web/.env.development` - App-specific development settings (no Supabase config)
- `apps/web/.env.test` - Generated from `packages/shared/.env.test`
- `apps/web/.env.production` - App-specific production settings (no Supabase config)

**Admin App:**
- `apps/admin/.env` - Generated from `packages/shared/.env`
- `apps/admin/.env.development` - Generated from `packages/shared/.env.development`

## Synchronization

### Automatic Sync Script

Use the sync script to update all app environment files from the shared configuration:

```bash
# Sync all environments
bun run --filter=@kit/shared sync-env

# This will sync:
# - Default configuration to .env.local files
# - Development configuration to .env.development files  
# - Test configuration to .env.test files
# - Production configuration to .env.production files
```

### What Gets Synced

The sync script automatically:
1. Reads Supabase configuration from `packages/shared/.env*` files
2. Generates app-specific environment files with proper variable names
3. Maintains app-specific configuration (like site URLs, app names)
4. Preserves non-Supabase environment variables in apps

## Usage in Code

### Import from Shared Package

```typescript
import { getSupabaseClientKeys, getSupabaseServiceRoleKey } from '@kit/shared/supabase/env';

// Get client configuration
const { url, anonKey } = getSupabaseClientKeys();

// Get service role key (server-side only)
const serviceRoleKey = getSupabaseServiceRoleKey();
```

### Existing Supabase Clients

The existing Supabase client functions automatically use the centralized configuration:

```typescript
import { getSupabaseServerClient } from '@kit/shared/supabase/server-client';
import { createBrowserClient } from '@kit/shared/supabase/browser-client';

// These automatically use the centralized environment configuration
const serverClient = getSupabaseServerClient();
const browserClient = createBrowserClient();
```

## Environment-Specific Configuration

### Development (Local Supabase)

When running `supabase start` locally, use `packages/shared/.env.development`:

```env
SUPABASE_URL=http://127.0.0.1:54321
SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SECRET_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Production

Update `packages/shared/.env.production` with your production credentials:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=your_production_publishable_key
SUPABASE_SECRET_KEY=your_production_secret_key
```

## Migration Notes

1. **No Direct Supabase Config in Apps**: Apps no longer contain Supabase environment variables
2. **Centralized Management**: All Supabase configuration is in `@kit/shared/supabase/env.ts`
3. **Backward Compatibility**: Legacy environment variable names are still supported
4. **Auto-Sync**: Use the sync script to keep app configurations updated
5. **Security**: Service role keys are properly isolated to server-side code

## Benefits

- **Maintainability**: Update Supabase configuration in one place
- **Security**: Centralized management of sensitive keys
- **Consistency**: All apps use the same Supabase configuration
- **Flexibility**: Easy to switch between environments (dev, staging, prod)
- **Type Safety**: Centralized validation of environment variables
- **Developer Experience**: Automatic synchronization across all apps

## Workflow

1. **Update Shared Config**: Modify `packages/shared/.env*` files
2. **Sync to Apps**: Run `bun run --filter=@kit/shared sync-env`
3. **Commit Changes**: All environment files are now consistent
4. **Deploy**: Apps automatically use the correct configuration for each environment