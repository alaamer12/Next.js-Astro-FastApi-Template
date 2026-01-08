import { createClient, SupabaseClient } from '@supabase/supabase-js';
import chalk from 'chalk';
import inquirer from 'inquirer';

export class SupabaseManager {
  private client: SupabaseClient | null = null;
  private config: {
    url: string;
    anonKey: string;
    serviceRoleKey?: string;
  } | null = null;

  constructor() {
    this.initializeClient();
  }

  private initializeClient() {
    const url = process.env.SUPABASE_URL || process.env.PUBLIC_SUPABASE_URL;
    const anonKey = process.env.SUPABASE_ANON_KEY || 
                   process.env.PUBLIC_SUPABASE_ANON_KEY ||
                   process.env.SUPABASE_PUBLISHABLE_KEY ||
                   process.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 
                          process.env.SUPABASE_SECRET_KEY;

    if (!url || !anonKey) {
      console.error(chalk.red('❌ Missing required Supabase configuration:'));
      console.error(chalk.red('   - SUPABASE_URL (or PUBLIC_SUPABASE_URL)'));
      console.error(chalk.red('   - SUPABASE_ANON_KEY (or PUBLIC_SUPABASE_ANON_KEY)'));
      console.error(chalk.yellow('\n💡 Make sure your .env file is properly configured'));
      process.exit(1);
    }

    this.config = { url, anonKey, serviceRoleKey };
    this.client = createClient(url, anonKey);
  }

  getClient(): SupabaseClient {
    if (!this.client) {
      throw new Error('Supabase client not initialized');
    }
    return this.client;
  }

  getAdminClient(): SupabaseClient {
    if (!this.config?.serviceRoleKey) {
      throw new Error('Service role key not available. Admin operations require SUPABASE_SERVICE_ROLE_KEY or SUPABASE_SECRET_KEY');
    }
    return createClient(this.config.url, this.config.serviceRoleKey);
  }

  async showEnvironmentInfo(showKeys: boolean = false) {
    const maskKey = (key: string) => {
      if (!showKeys) return '***masked***';
      return key.substring(0, 8) + '...' + key.substring(key.length - 8);
    };

    console.log(chalk.cyan('Environment Configuration:'));
    console.log(`  URL: ${chalk.green(this.config?.url || 'Not set')}`);
    console.log(`  Anon Key: ${chalk.green(this.config?.anonKey ? maskKey(this.config.anonKey) : 'Not set')}`);
    console.log(`  Service Role Key: ${chalk.green(this.config?.serviceRoleKey ? maskKey(this.config.serviceRoleKey) : 'Not set')}`);
    
    // Check for legacy vs new key naming
    const isLegacyDisabled = process.env.IS_LEGACY_KEYS_DISABLED === 'true';
    console.log(`  Key Type: ${chalk.yellow(isLegacyDisabled ? 'New (publishable/secret)' : 'Legacy (anon/service_role)')}`);
  }

  async startInteractiveMode() {
    while (true) {
      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: 'What would you like to do?',
          choices: [
            { name: '🔍 Test Connection', value: 'ping' },
            { name: '📋 List Tables', value: 'tables' },
            { name: '🔍 Inspect Database', value: 'inspect' },
            { name: '📊 Sample Table Data', value: 'sample' },
            { name: '🔢 Count Table Rows', value: 'count' },
            { name: '🔧 Show Environment Info', value: 'env' },
            { name: '🏥 Health Check', value: 'health' },
            { name: '❌ Exit', value: 'exit' }
          ]
        }
      ]);

      if (action === 'exit') {
        console.log(chalk.green('👋 Goodbye!'));
        break;
      }

      await this.handleInteractiveAction(action);
      console.log(); // Add spacing between actions
    }
  }

  private async handleInteractiveAction(action: string) {
    const { ConnectionTester } = await import('./connection-tester.js');
    const { DatabaseInspector } = await import('./database-inspector.js');
    const { TableManager } = await import('./table-manager.js');

    switch (action) {
      case 'ping':
        const tester = new ConnectionTester();
        await tester.testConnection(true);
        break;

      case 'tables':
        const tableManager = new TableManager();
        await tableManager.listTables();
        break;

      case 'inspect':
        const inspector = new DatabaseInspector();
        await inspector.showDatabaseInfo();
        break;

      case 'sample':
        const { tableName } = await inquirer.prompt([
          {
            type: 'input',
            name: 'tableName',
            message: 'Enter table name to sample:'
          }
        ]);
        const sampleManager = new TableManager();
        await sampleManager.sampleData(tableName, 10);
        break;

      case 'count':
        const { countTableName } = await inquirer.prompt([
          {
            type: 'input',
            name: 'countTableName',
            message: 'Enter table name to count:'
          }
        ]);
        const countManager = new TableManager();
        await countManager.countRows(countTableName);
        break;

      case 'env':
        await this.showEnvironmentInfo(true);
        break;

      case 'health':
        const healthTester = new ConnectionTester();
        const healthInspector = new DatabaseInspector();
        const healthTableManager = new TableManager();
        
        await healthTester.testConnection(false);
        console.log();
        await healthInspector.showDatabaseInfo();
        console.log();
        await healthTableManager.listTables();
        break;
    }
  }
}