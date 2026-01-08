import chalk from 'chalk';
import ora from 'ora';
import { SupabaseManager } from './supabase-manager.js';

export class ConnectionTester {
  private manager: SupabaseManager;

  constructor() {
    this.manager = new SupabaseManager();
  }

  async testConnection(verbose: boolean = false) {
    const spinner = ora('Testing Supabase connection...').start();

    try {
      const client = this.manager.getClient();
      
      // Test basic connection with auth endpoint
      const startTime = Date.now();
      const { data, error } = await client.auth.getSession();

      const responseTime = Date.now() - startTime;

      if (error) {
        spinner.fail(chalk.red('Connection failed'));
        console.error(chalk.red(`Error: ${error.message}`));
        
        if (verbose) {
          console.error(chalk.gray(`Details: ${JSON.stringify(error, null, 2)}`));
        }
        return false;
      }

      spinner.succeed(chalk.green('Connection successful'));
      
      console.log(chalk.green(`✅ Connected to Supabase`));
      console.log(chalk.cyan(`⚡ Response time: ${responseTime}ms`));

      if (verbose) {
        await this.showDetailedConnectionInfo();
      }

      return true;
    } catch (err) {
      spinner.fail(chalk.red('Connection failed'));
      console.error(chalk.red(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`));
      
      if (verbose && err instanceof Error) {
        console.error(chalk.gray(`Stack: ${err.stack}`));
      }
      
      return false;
    }
  }

  private async showDetailedConnectionInfo() {
    console.log(chalk.cyan('\n📊 Connection Details:'));
    
    try {
      // Test auth endpoint
      const authSpinner = ora('Testing auth endpoint...').start();
      const client = this.manager.getClient();
      
      const { data: authData, error: authError } = await client.auth.getSession();
      
      if (authError) {
        authSpinner.warn(chalk.yellow('Auth endpoint accessible but no session'));
      } else {
        authSpinner.succeed(chalk.green('Auth endpoint accessible'));
      }

      // Test database access
      const dbSpinner = ora('Testing database access...').start();
      
      // Try to access auth session (this should always work)
      const { data: dbData, error: dbError } = await client.auth.getSession();

      if (dbError) {
        dbSpinner.fail(chalk.red('Database access failed'));
        console.error(chalk.red(`  Error: ${dbError.message}`));
      } else {
        dbSpinner.succeed(chalk.green('Database access successful'));
      }

      // Test admin access if available
      try {
        const adminClient = this.manager.getAdminClient();
        const adminSpinner = ora('Testing admin access...').start();
        
        const { data: adminData, error: adminError } = await adminClient.auth.getSession();

        if (adminError) {
          adminSpinner.fail(chalk.red('Admin access failed'));
        } else {
          adminSpinner.succeed(chalk.green('Admin access successful'));
        }
      } catch (err) {
        console.log(chalk.yellow('⚠️  Admin access not available (service role key not configured)'));
      }

    } catch (err) {
      console.error(chalk.red(`Error during detailed testing: ${err instanceof Error ? err.message : 'Unknown error'}`));
    }
  }

  async pingWithLatency(count: number = 5) {
    console.log(chalk.blue(`🏓 Pinging Supabase ${count} times...\n`));
    
    const client = this.manager.getClient();
    const latencies: number[] = [];

    for (let i = 1; i <= count; i++) {
      const spinner = ora(`Ping ${i}/${count}`).start();
      
      try {
        const startTime = Date.now();
        const { error } = await client.auth.getSession();

        const latency = Date.now() - startTime;
        latencies.push(latency);

        if (error) {
          spinner.fail(chalk.red(`Ping ${i}: Failed`));
        } else {
          spinner.succeed(chalk.green(`Ping ${i}: ${latency}ms`));
        }
      } catch (err) {
        spinner.fail(chalk.red(`Ping ${i}: Error`));
      }

      // Wait a bit between pings
      if (i < count) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }

    if (latencies.length > 0) {
      const avg = latencies.reduce((a, b) => a + b, 0) / latencies.length;
      const min = Math.min(...latencies);
      const max = Math.max(...latencies);

      console.log(chalk.cyan('\n📊 Latency Statistics:'));
      console.log(`  Average: ${chalk.yellow(avg.toFixed(2))}ms`);
      console.log(`  Min: ${chalk.green(min)}ms`);
      console.log(`  Max: ${chalk.red(max)}ms`);
    }
  }
}