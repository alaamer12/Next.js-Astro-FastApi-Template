#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { config } from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables from workspace root
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const workspaceRoot = join(__dirname, '../../../');

// Try to load .env files from different locations
config({ path: join(workspaceRoot, '.env') });
config({ path: join(workspaceRoot, '.env.local') });
config({ path: join(workspaceRoot, 'packages/shared/.env') });

import { SupabaseManager } from './supabase-manager.js';
import { DatabaseInspector } from './database-inspector.js';
import { ConnectionTester } from './connection-tester.js';
import { TableManager } from './table-manager.js';

const program = new Command();

program
  .name('supabase-manager')
  .description('Global Supabase management utility for myproject monorepo')
  .version('0.1.0');

// Connection testing command
program
  .command('ping')
  .description('Test connection to Supabase')
  .option('-v, --verbose', 'Show detailed connection info')
  .action(async (options) => {
    console.log(chalk.blue('🔍 Testing Supabase connection...\n'));
    
    const tester = new ConnectionTester();
    await tester.testConnection(options.verbose);
  });

// Database inspection command
program
  .command('inspect')
  .description('Inspect database structure and information')
  .option('-t, --tables', 'Show all tables')
  .option('-s, --schema <name>', 'Show specific schema', 'public')
  .option('-d, --details', 'Show detailed table information')
  .action(async (options) => {
    console.log(chalk.blue('🔍 Inspecting database...\n'));
    
    const inspector = new DatabaseInspector();
    
    if (options.tables) {
      await inspector.showTables(options.schema, options.details);
    } else {
      await inspector.showDatabaseInfo();
    }
  });

// Table management command
program
  .command('tables')
  .description('Manage database tables')
  .option('-l, --list', 'List all tables')
  .option('-c, --count <table>', 'Count rows in a table')
  .option('-s, --sample <table>', 'Show sample data from a table')
  .option('--limit <number>', 'Limit number of rows (default: 10)', '10')
  .action(async (options) => {
    const manager = new TableManager();
    
    if (options.list) {
      console.log(chalk.blue('📋 Listing all tables...\n'));
      await manager.listTables();
    } else if (options.count) {
      console.log(chalk.blue(`🔢 Counting rows in table: ${options.count}\n`));
      await manager.countRows(options.count);
    } else if (options.sample) {
      console.log(chalk.blue(`📊 Sample data from table: ${options.sample}\n`));
      await manager.sampleData(options.sample, parseInt(options.limit));
    } else {
      console.log(chalk.yellow('Please specify an action: --list, --count <table>, or --sample <table>'));
    }
  });

// Interactive mode
program
  .command('interactive')
  .alias('i')
  .description('Start interactive mode')
  .action(async () => {
    console.log(chalk.green('🚀 Starting Supabase Manager Interactive Mode\n'));
    
    const manager = new SupabaseManager();
    await manager.startInteractiveMode();
  });

// Environment info command
program
  .command('env')
  .description('Show environment configuration')
  .option('--show-keys', 'Show (masked) API keys')
  .action(async (options) => {
    console.log(chalk.blue('🔧 Environment Configuration\n'));
    
    const manager = new SupabaseManager();
    await manager.showEnvironmentInfo(options.showKeys);
  });

// Health check command
program
  .command('health')
  .description('Comprehensive health check')
  .action(async () => {
    console.log(chalk.blue('🏥 Running comprehensive health check...\n'));
    
    const tester = new ConnectionTester();
    const inspector = new DatabaseInspector();
    
    // Test connection
    await tester.testConnection(false);
    console.log();
    
    // Show basic database info
    await inspector.showDatabaseInfo();
    console.log();
    
    // Show table count
    const manager = new TableManager();
    await manager.listTables();
  });

program.parse();