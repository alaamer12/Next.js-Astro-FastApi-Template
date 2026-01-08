import chalk from 'chalk';
import ora from 'ora';
import { table } from 'table';
import { SupabaseManager } from './supabase-manager.js';

export class TableManager {
  private manager: SupabaseManager;

  constructor() {
    this.manager = new SupabaseManager();
  }

  async listTables(schema: string = 'public') {
    const spinner = ora('Fetching table list...').start();

    try {
      const client = this.manager.getClient();

      // Since we can't access information_schema directly, let's try common tables
      const commonTables = [
        'auth.users',
        'auth.sessions', 
        'auth.refresh_tokens',
        'storage.buckets',
        'storage.objects'
      ];

      const availableTables: string[] = [];
      
      for (const tableName of commonTables) {
        try {
          const { error } = await client
            .from(tableName)
            .select('*')
            .limit(1);
          
          if (!error) {
            availableTables.push(tableName);
          }
        } catch (err) {
          // Table doesn't exist or no access
        }
      }

      spinner.succeed(chalk.green(`Found ${availableTables.length} accessible tables`));

      if (availableTables.length === 0) {
        console.log(chalk.yellow('No accessible tables found'));
        console.log(chalk.cyan('\n💡 This might be because:'));
        console.log('  - Your database is empty');
        console.log('  - Row Level Security (RLS) is enabled');
        console.log('  - You need admin/service role access');
        return;
      }

      console.log(chalk.cyan('\n📋 Accessible Tables:'));

      availableTables.forEach(tableName => {
        const [schema, table] = tableName.includes('.') ? tableName.split('.') : ['public', tableName];
        console.log(`  ${chalk.cyan(schema)}.${chalk.green(table)}`);
      });

      console.log(chalk.cyan(`\n📊 Summary:`));
      console.log(`  Accessible Tables: ${chalk.yellow(availableTables.length)}`);
      
      console.log(chalk.cyan('\n💡 To inspect a specific table:'));
      console.log(`  ${chalk.gray('bun run db:manager tables --count <table>')}`);
      console.log(`  ${chalk.gray('bun run db:manager tables --sample <table>')}`);

    } catch (err) {
      spinner.fail(chalk.red('Failed to retrieve tables'));
      console.error(chalk.red(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`));
    }
  }

  async countRows(tableName: string, schema: string = 'public') {
    const spinner = ora(`Counting rows in table: ${tableName}...`).start();

    try {
      const client = this.manager.getClient();

      // First verify the table exists
      const { data: tableExists, error: tableError } = await client
        .from('information_schema.tables')
        .select('table_name')
        .eq('table_schema', schema)
        .eq('table_name', tableName)
        .eq('table_type', 'BASE TABLE')
        .single();

      if (tableError || !tableExists) {
        spinner.fail(chalk.red(`Table not found: ${tableName}`));
        console.error(chalk.red(`Table "${tableName}" does not exist in schema "${schema}"`));
        return;
      }

      // Count rows
      const { count, error: countError } = await client
        .from(tableName)
        .select('*', { count: 'exact', head: true });

      if (countError) {
        spinner.fail(chalk.red('Failed to count rows'));
        console.error(chalk.red(`Error: ${countError.message}`));
        return;
      }

      spinner.succeed(chalk.green(`Row count retrieved for: ${tableName}`));

      console.log(chalk.cyan(`\n🔢 Table: ${chalk.bold(tableName)}`));
      console.log(`Schema: ${chalk.yellow(schema)}`);
      console.log(`Total Rows: ${chalk.green(count?.toLocaleString() || '0')}`);

    } catch (err) {
      spinner.fail(chalk.red('Failed to count rows'));
      console.error(chalk.red(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`));
    }
  }

  async sampleData(tableName: string, limit: number = 10, schema: string = 'public') {
    const spinner = ora(`Fetching sample data from: ${tableName}...`).start();

    try {
      const client = this.manager.getClient();

      // First verify the table exists and get column info
      const { data: columnData, error: columnError } = await client
        .from('information_schema.columns')
        .select('column_name, data_type')
        .eq('table_schema', schema)
        .eq('table_name', tableName)
        .order('ordinal_position');

      if (columnError || !columnData || columnData.length === 0) {
        spinner.fail(chalk.red(`Table not found or has no columns: ${tableName}`));
        return;
      }

      // Get sample data
      const { data: sampleData, error: sampleError } = await client
        .from(tableName)
        .select('*')
        .limit(limit);

      if (sampleError) {
        spinner.fail(chalk.red('Failed to fetch sample data'));
        console.error(chalk.red(`Error: ${sampleError.message}`));
        return;
      }

      spinner.succeed(chalk.green(`Sample data retrieved from: ${tableName}`));

      console.log(chalk.cyan(`\n📊 Sample Data: ${chalk.bold(tableName)}`));
      console.log(`Schema: ${chalk.yellow(schema)}`);
      console.log(`Showing: ${chalk.yellow(Math.min(limit, sampleData?.length || 0))} rows`);
      console.log(`Columns: ${chalk.yellow(columnData.length)}`);

      if (!sampleData || sampleData.length === 0) {
        console.log(chalk.yellow('\nNo data found in this table'));
        return;
      }

      // Prepare table data for display
      const headers = columnData.map(col => chalk.bold(col.column_name));
      const tableRows = [headers];

      sampleData.forEach(row => {
        const rowData = columnData.map(col => {
          const value = row[col.column_name];
          
          if (value === null) {
            return chalk.gray('NULL');
          } else if (value === undefined) {
            return chalk.gray('undefined');
          } else if (typeof value === 'string' && value.length > 50) {
            return chalk.cyan(value.substring(0, 47) + '...');
          } else if (typeof value === 'object') {
            return chalk.cyan(JSON.stringify(value));
          } else {
            return chalk.green(String(value));
          }
        });
        
        tableRows.push(rowData);
      });

      console.log('\n' + table(tableRows, {
        border: {
          topBody: '─',
          topJoin: '┬',
          topLeft: '┌',
          topRight: '┐',
          bottomBody: '─',
          bottomJoin: '┴',
          bottomLeft: '└',
          bottomRight: '┘',
          bodyLeft: '│',
          bodyRight: '│',
          bodyJoin: '│',
          joinBody: '─',
          joinLeft: '├',
          joinRight: '┤',
          joinJoin: '┼'
        },
        columnDefault: {
          width: 20,
          wrapWord: true
        }
      }));

      // Show column types
      console.log(chalk.cyan('\n📋 Column Types:'));
      columnData.forEach(col => {
        console.log(`  ${chalk.green(col.column_name)}: ${chalk.yellow(col.data_type)}`);
      });

    } catch (err) {
      spinner.fail(chalk.red('Failed to fetch sample data'));
      console.error(chalk.red(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`));
    }
  }

  async analyzeTableStats(tableName: string, schema: string = 'public') {
    const spinner = ora(`Analyzing table statistics: ${tableName}...`).start();

    try {
      const client = this.manager.getClient();

      // Get basic table info
      const { data: columnData, error: columnError } = await client
        .from('information_schema.columns')
        .select('column_name, data_type, is_nullable')
        .eq('table_schema', schema)
        .eq('table_name', tableName)
        .order('ordinal_position');

      if (columnError || !columnData) {
        spinner.fail(chalk.red(`Failed to analyze table: ${tableName}`));
        return;
      }

      // Get row count
      const { count, error: countError } = await client
        .from(tableName)
        .select('*', { count: 'exact', head: true });

      spinner.succeed(chalk.green(`Table statistics retrieved: ${tableName}`));

      console.log(chalk.cyan(`\n📊 Table Statistics: ${chalk.bold(tableName)}`));
      console.log(`Schema: ${chalk.yellow(schema)}`);
      console.log(`Total Rows: ${chalk.green(count?.toLocaleString() || '0')}`);
      console.log(`Total Columns: ${chalk.green(columnData.length)}`);

      // Analyze column types
      const typeStats = columnData.reduce((acc, col) => {
        acc[col.data_type] = (acc[col.data_type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      console.log(chalk.cyan('\n📋 Column Type Distribution:'));
      Object.entries(typeStats).forEach(([type, count]) => {
        console.log(`  ${chalk.green(type)}: ${chalk.yellow(count)} columns`);
      });

      // Analyze nullable columns
      const nullableCount = columnData.filter(col => col.is_nullable === 'YES').length;
      const nonNullableCount = columnData.length - nullableCount;

      console.log(chalk.cyan('\n🔒 Nullable Analysis:'));
      console.log(`  Nullable: ${chalk.yellow(nullableCount)} columns`);
      console.log(`  Non-nullable: ${chalk.green(nonNullableCount)} columns`);

    } catch (err) {
      spinner.fail(chalk.red('Failed to analyze table statistics'));
      console.error(chalk.red(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`));
    }
  }
}