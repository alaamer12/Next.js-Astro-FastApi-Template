# Project Structure

## Monorepo Organization

The project follows a domain-driven monorepo structure with clear separation between applications, shared packages, and tooling.

```
myproject/
├── apps/                    # Application layer
│   ├── web/                 # Next.js user-facing platform
│   ├── admin/               # Astro admin panel
│   └── backend/             # FastAPI Python backend
├── packages/                # Shared libraries
│   ├── features/            # Feature-specific packages
│   ├── shared/              # Core utilities and configuration
│   ├── ui/                  # Component library
│   ├── i18n/                # Internationalization
│   └── style/               # Design system and global styles
├── tooling/                 # Development tools
│   ├── prettier/            # Code formatting configuration
│   ├── typescript/          # TypeScript configuration
│   └── supabase-manager/    # Database management utilities
└── docs/                    # Project documentation
```

## Applications (`apps/`)

### Web App (`apps/web/`)
**Purpose**: User-facing Next.js application for fund discovery and analysis

```
apps/web/
├── app/                     # Next.js App Router pages
│   ├── auth/                # Authentication pages
│   ├── home/                # Dashboard and main content
│   └── update-password/     # Password management
├── components/              # App-specific components
├── config/                  # Application configuration
├── lib/                     # Utilities and helpers
├── public/                  # Static assets
└── styles/                  # Global styles
```

### Admin Panel (`apps/admin/`)
**Purpose**: Astro-based admin interface for fund and data management

```
apps/admin/
├── src/
│   ├── components/          # Admin UI components
│   ├── layouts/             # Page layouts
│   ├── lib/                 # Admin utilities
│   ├── pages/               # Astro pages
│   └── styles/              # Admin-specific styles
└── public/                  # Admin static assets
```

### Backend API (`apps/backend/`)
**Purpose**: FastAPI Python backend providing REST API

```
apps/backend/
├── app/
│   ├── api/                 # API route handlers
│   ├── core/                # Core configuration and utilities
│   ├── database/            # Database connection and setup
│   ├── models/              # SQLAlchemy models
│   ├── repositories/        # Data access layer
│   ├── schemas/             # Pydantic schemas
│   ├── services/            # Business logic layer
│   └── templates/           # Email/HTML templates
├── alembic/                 # Database migrations
├── scripts/                 # Utility scripts
├── tests/                   # Test suites
└── postman/                 # API testing collections
```

## Shared Packages (`packages/`)

### Core Packages

- **`shared/`**: Environment configuration, Supabase clients, logging utilities
- **`ui/`**: Reusable UI components built on Radix UI and Tailwind
- **`i18n/`**: Internationalization setup for English/Arabic support
- **`style/`**: Global CSS, Tailwind configuration, design tokens

### Feature Packages (`packages/features/`)

- **`auth/`**: Authentication components and utilities
- **`accounts/`**: User account management features

## Tooling (`tooling/`)

- **`prettier/`**: Shared Prettier configuration across all packages
- **`typescript/`**: Base TypeScript configuration
- **`supabase-manager/`**: Database management and inspection tools

## Configuration Files

### Root Level
- **`package.json`**: Workspace configuration and scripts
- **`turbo.json`**: Turborepo build pipeline configuration
- **`bun.toml`**: Bun package manager settings
- **`.syncpackrc`**: Package version synchronization rules

### Environment Management
- **`.env`** files at multiple levels (root, apps, packages)
- **`packages/shared/scripts/sync-env.js`**: Environment synchronization
- **`packages/shared/scripts/validate-env.ts`**: Environment validation

## Naming Conventions

### Packages
- **Apps**: `@myproject/[app-name]` (e.g., `@myproject/web`, `@myproject/admin`)
- **Shared**: `@kit/[package-name]` (e.g., `@kit/ui`, `@kit/shared`)
- **Style**: `@myproject/style` for design system

### Files and Directories
- **Components**: PascalCase (e.g., `UserProfile.tsx`)
- **Utilities**: camelCase (e.g., `formatCurrency.ts`)
- **Pages**: kebab-case for routes (e.g., `fund-comparison.tsx`)
- **Configuration**: kebab-case (e.g., `tailwind.config.mjs`)

## Import Patterns

### Workspace Dependencies
```typescript
// Shared utilities
import { logger } from '@kit/shared/logger';
import { createSupabaseClient } from '@kit/shared/supabase/browser-client';

// UI components
import { Button } from '@kit/ui/button';
import { Card } from '@kit/ui/card';

// Feature packages
import { AuthProvider } from '@kit/auth';
import { AccountSettings } from '@kit/accounts';
```

### Internal Imports
```typescript
// Relative imports within same package
import { validateInput } from '../utils/validation';
import { UserCard } from './UserCard';

// Absolute imports from package root
import { config } from '~/config/app.config';
import { api } from '~/lib/api';
```

## Build and Development

### Workspace Scripts
- All commands run from root using `bun [command]`
- Turborepo handles dependency resolution and caching
- Environment variables automatically synced before builds

### Package Dependencies
- Shared packages are workspace dependencies (`workspace:*`)
- External dependencies managed with syncpack for version consistency
- TypeScript configurations extend from `@kit/tsconfig`