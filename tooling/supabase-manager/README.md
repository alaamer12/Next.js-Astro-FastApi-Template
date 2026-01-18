# Supabase Manager

A comprehensive command-line tool for managing and inspecting your Supabase database across the myproject monorepo.

## Features

- 🔍 **Connection Testing** - Test connectivity and latency to your Supabase instance
- 📋 **Database Inspection** - View database structure, schemas, and table information
- 📊 **Table Management** - List tables, count rows, and sample data
- 🏥 **Health Checks** - Comprehensive database health monitoring
- 🔧 **Environment Info** - View and validate environment configuration
- 🚀 **Interactive Mode** - User-friendly interactive interface

## Installation

From the workspace root:

```bash
cd tooling/supabase-manager
bun install
bun run build
```

## Usage

### Command Line Interface

```bash
# Test connection to Supabase
bun run dev ping

# Test connection with detailed info
bun run dev ping --verbose

# Show database information
bun run dev inspect

# List all tables
bun run dev tables --list

# Count rows in a specific table
bun run dev tables --count users

# Sample data from a table
bun run dev tables --sample users --limit 5

# Show environment configuration
bun run dev env

# Show environment with masked keys
bun run dev env --show-keys

# Run comprehensive health check
bun run dev health

# Start interactive mode
bun run dev interactive
```

### Interactive Mode

Start the interactive mode for a user-friendly experience:

```bash
bun run dev interactive
```

This provides a menu-driven interface with all available operations.

## Environment Configuration

The tool automatically loads environment variables from:

1. Workspace root `.env`
2. Workspace root `.env.local`
3. `packages/shared/.env`

### Required Environment Variables

```bash
# Supabase URL (required)
SUPABASE_URL=https://your-project.supabase.co

# Public/Anon Key (required)
SUPABASE_ANON_KEY=your-anon-key
# OR (new naming)
SUPABASE_PUBLISHABLE_KEY=your-publishable-key

# Service Role Key (optional, for admin operations)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
# OR (new naming)
SUPABASE_SECRET_KEY=your-secret-key

# Key naming flag (optional)
IS_LEGACY_KEYS_DISABLED=false
```

## Commands Reference

### Connection Testing

```bash
# Basic connection test
bun run dev ping

# Detailed connection test with latency info
bun run dev ping --verbose
```

### Database Inspection

```bash
# Show general database information
bun run dev inspect

# Show all tables in public schema
bun run dev inspect --tables

# Show tables in specific schema
bun run dev inspect --tables --schema auth

# Show detailed table information
bun run dev inspect --tables --details
```

### Table Management

```bash
# List all tables
bun run dev tables --list

# Count rows in a table
bun run dev tables --count users

# Sample data from a table (default: 10 rows)
bun run dev tables --sample posts

# Sample with custom limit
bun run dev tables --sample posts --limit 20
```

### Environment & Health

```bash
# Show environment configuration
bun run dev env

# Show environment with API keys (masked)
bun run dev env --show-keys

# Run comprehensive health check
bun run dev health
```

## Examples

### Basic Usage

```bash
# Quick health check
bun run dev health

# Check specific table
bun run dev tables --count users
bun run dev tables --sample users --limit 5
```

### Development Workflow

```bash
# 1. Test connection
bun run dev ping

# 2. Inspect database structure
bun run dev inspect --tables --details

# 3. Check data in key tables
bun run dev tables --sample users --limit 3
bun run dev tables --sample posts --limit 3

# 4. Monitor table sizes
bun run dev tables --count users
bun run dev tables --count posts
```

### Interactive Mode

For a more user-friendly experience:

```bash
bun run dev interactive
```

Then select from the menu:
- 🔍 Test Connection
- 📋 List Tables  
- 🔍 Inspect Database
- 📊 Sample Table Data
- 🔢 Count Table Rows
- 🔧 Show Environment Info
- 🏥 Health Check

## Troubleshooting

### Connection Issues

1. **Check environment variables**:
   ```bash
   bun run dev env
   ```

2. **Test basic connectivity**:
   ```bash
   bun run dev ping --verbose
   ```

3. **Verify database access**:
   ```bash
   bun run dev inspect
   ```

### Common Errors

- **"Missing required Supabase configuration"**: Check your `.env` files
- **"Connection failed"**: Verify your Supabase URL and keys
- **"Table not found"**: Check table name spelling and schema
- **"Admin access not available"**: Service role key not configured

## Development

### Building

```bash
bun run build
```

### Running in Development

```bash
bun run dev [command]
```

### Adding New Features

1. Create new modules in `src/`
2. Export functionality from main classes
3. Add commands to `src/index.ts`
4. Update this README

## Integration with Monorepo

This tool is designed to work with both the admin and web applications in the myproject monorepo. It automatically detects and uses the same Supabase configuration as your applications.

### Usage in CI/CD

```bash
# Health check in CI
bun run dev health

# Verify database structure
bun run dev inspect --tables

# Check critical tables have data
bun run dev tables --count users
```