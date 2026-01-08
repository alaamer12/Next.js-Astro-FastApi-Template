# Supabase Manager

A comprehensive command-line tool for managing and inspecting your Supabase database across the SNDUK monorepo.

## Quick Start

From the workspace root, you can use these convenient commands:

```bash
# Test connection to Supabase
bun run db:ping

# Run comprehensive health check
bun run db:health

# List accessible tables
bun run db:tables

# Show database information
bun run db:inspect

# Start interactive mode (recommended for beginners)
bun run db:interactive

# Show environment configuration
bun run --cwd tooling/supabase-manager dev env
```

## Features

- 🔍 **Connection Testing** - Test connectivity and latency to your Supabase instance
- 📋 **Database Inspection** - View database structure and accessible tables
- 📊 **Table Management** - Count rows and sample data from tables
- 🏥 **Health Checks** - Comprehensive database health monitoring
- 🔧 **Environment Info** - View and validate environment configuration
- 🚀 **Interactive Mode** - User-friendly interactive interface

## Common Use Cases

### Development Workflow

```bash
# 1. Check if Supabase is accessible
bun run db:ping

# 2. Run health check to see overall status
bun run db:health

# 3. See what tables you can access
bun run db:tables

# 4. Check specific table data
bun run db:manager tables --count auth.users
bun run db:manager tables --sample auth.users --limit 5
```

### Debugging Connection Issues

```bash
# Check environment configuration
bun run db:manager env

# Test connection with detailed info
bun run db:manager ping --verbose

# Run comprehensive health check
bun run db:health
```

### Interactive Mode (Recommended)

For a user-friendly experience, use interactive mode:

```bash
bun run db:interactive
```

This provides a menu-driven interface with all available operations.

## Advanced Usage

### Full Command Reference

```bash
# Connection testing
bun run db:manager ping                    # Basic connection test
bun run db:manager ping --verbose          # Detailed connection test

# Database inspection
bun run db:manager inspect                 # Show database info
bun run db:manager inspect --tables        # Show tables (if accessible)

# Table management
bun run db:manager tables --list           # List accessible tables
bun run db:manager tables --count <table>  # Count rows in table
bun run db:manager tables --sample <table> # Sample data from table

# Environment & health
bun run db:manager env                     # Show environment config
bun run db:manager env --show-keys         # Show masked API keys
bun run db:manager health                  # Comprehensive health check

# Interactive mode
bun run db:manager interactive             # Start interactive mode
```

### Working with Specific Tables

```bash
# Count rows in auth.users table
bun run db:manager tables --count "auth.users"

# Sample 10 rows from auth.users
bun run db:manager tables --sample "auth.users" --limit 10

# Check storage buckets
bun run db:manager tables --sample "storage.buckets"
```

## Understanding the Output

### Connection Test Results

- ✅ **Connection successful** - Supabase is accessible
- ❌ **Connection failed** - Check your environment variables
- ⚡ **Response time** - Network latency to Supabase

### Database Information

- **Type**: Always shows "PostgreSQL (Supabase)"
- **Status**: Connection status
- **Auth Tables**: Whether auth tables are accessible

### Table Access

The tool shows "Limited access" or "0 accessible tables" when:
- Row Level Security (RLS) is enabled (normal for production)
- You're using the anon key (limited permissions)
- Your database is empty

This is **normal behavior** for secure Supabase setups.

## Environment Configuration

The tool automatically loads environment variables from:

1. Workspace root `.env`
2. Workspace root `.env.local`  
3. `packages/shared/.env`

### Required Variables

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

## Troubleshooting

### "Connection failed"
1. Check your environment variables: `bun run db:manager env`
2. Verify your Supabase URL and keys
3. Test with verbose mode: `bun run db:manager ping --verbose`

### "No accessible tables"
This is normal when:
- Using anon key with RLS enabled
- Database is empty
- Tables require authentication

### "Missing required Supabase configuration"
- Check your `.env` files exist
- Verify `SUPABASE_URL` and anon key are set
- Run `bun run db:manager env` to see current config

## Integration with Development

### In CI/CD Pipelines

```bash
# Health check in CI
bun run db:health

# Verify connection before deployment
bun run db:ping
```

### During Development

```bash
# Quick status check
bun run db:health

# Monitor specific tables
bun run db:manager tables --count users
bun run db:manager tables --count posts
```

### Team Collaboration

Share database status easily:
```bash
# Get comprehensive status
bun run db:health > database-status.txt

# Check environment consistency
bun run db:manager env
```

## Security Notes

- The tool uses your configured Supabase keys
- Service role key enables admin operations (use carefully)
- Environment info masks sensitive keys by default
- All operations respect Row Level Security (RLS)

## Getting Help

- Use `bun run db:interactive` for guided operations
- Check `tooling/supabase-manager/README.md` for detailed documentation
- Run `bun run db:manager --help` for command reference