# Technology Stack

## Build System & Package Management

- **Monorepo**: Turborepo for build orchestration and caching
- **Package Manager**: Bun (>=1.2.21) with workspace support
- **Node.js**: >=20.0.0 required
- **Environment Sync**: Automated .env synchronization across packages

## Frontend Applications

### Web App (Next.js)
- **Framework**: Next.js 16.1.1 with App Router
- **React**: 19.2.3 with React Compiler optimization
- **Styling**: Tailwind CSS 4.x with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui
- **Charts**: Recharts for performance visualizations
- **Forms**: React Hook Form with Zod validation
- **State**: React Query for server state management
- **Themes**: next-themes for dark/light mode

### Admin Panel (Astro)
- **Framework**: Astro 5.14.4 for content-focused admin interface
- **Styling**: Tailwind CSS with shared design tokens
- **Icons**: Astro Icon integration
- **HTTP Client**: Ky for API communication

## Backend API (Python)

- **Framework**: FastAPI with async/await support
- **Runtime**: Python 3.11+ with uvicorn ASGI server
- **Database**: PostgreSQL with SQLAlchemy 2.x ORM
- **Migrations**: Alembic for database schema management
- **Authentication**: JWT tokens with python-jose
- **Validation**: Pydantic v2 for request/response schemas
- **Caching**: Redis with fastapi-cache2
- **Rate Limiting**: fastapi-limiter with Redis backend
- **Testing**: pytest with asyncio support

## Database & Infrastructure

- **Primary DB**: PostgreSQL (Supabase hosted)
- **Caching**: Redis for session storage and rate limiting
- **File Storage**: Cloud storage for fund logos and assets
- **Authentication**: Supabase Auth integration

## Shared Packages

- **@kit/shared**: Environment configuration, Supabase clients, logging
- **@kit/ui**: Shared component library with Tailwind
- **@kit/i18n**: Internationalization support (English/Arabic)
- **@myproject/style**: Global CSS and design tokens

## Development Tools

- **Formatting**: Prettier with import sorting
- **Type Checking**: TypeScript 5.9.3 across all packages
- **Linting**: Ruff for Python, ESLint for TypeScript
- **Testing**: Vitest for frontend, pytest for backend
- **Package Sync**: syncpack for dependency management

## Common Commands

```bash
# Development
bun dev                    # Start all apps in development mode
bun dev:prod              # Start with production environment

# Building
bun build                 # Production build all packages
bun build:dev             # Development build

# Code Quality
bun format                # Check formatting
bun format:fix            # Fix formatting issues
bun typecheck             # Type check all packages
bun test                  # Run all tests
bun test:watch            # Run tests in watch mode

# Environment
bun sync-env              # Sync environment variables
bun validate-env          # Validate environment configuration

# Database (Backend)
bun db:ping               # Test database connection
bun db:tables             # List database tables
bun db:inspect            # Inspect database schema

# Package Management
bun sp:list               # List package version mismatches
bun sp:fix                # Fix package version mismatches
```

## Architecture Patterns

- **Monorepo**: Apps and packages organized by domain
- **Feature Flags**: Runtime configuration for gradual feature rollout
- **Environment Parity**: Consistent configuration across dev/staging/prod
- **API-First**: Backend provides REST API consumed by multiple frontends
- **Component-Driven**: Shared UI components across applications
- **Type Safety**: End-to-end TypeScript with strict configuration