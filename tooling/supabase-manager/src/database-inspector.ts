import chalk from 'chalk';
import ora from 'ora';
import { table } from 'table';
import { SupabaseManager } from './supabase-manager.js';

export class DatabaseInspector {
  private manager: SupabaseManager;

  constructor() {
    this.manager = new SupabaseManager();
  }

  async showDatabaseInfo() {
    const spinner = ora('Fetching database information...').start();

    try {
      const client = this.manager.getClient();

      spinner.succeed(chalk.green('Connected to Supabase database'));

      console.log(chalk.cyan('🗄️  Database Information:'));
      console.log(`  Type: ${chalk.green('PostgreSQL (Supabase)')}`);
      console.log(`  Status: ${chalk.green('Connected')}`);
      
      // Try to get some basic info if possible
      try {
        // This is a simple way to test if we can access any tables
        const { error: testError } = await client
          .from('auth.users')
          .select('id')
          .limit(1);
        
        if (!testError) {
          console.log(`  Auth Tables: ${chalk.green('Accessible')}`);
        } else {
          console.log(`  Auth Tables: ${chalk.yellow('Limited access')}`);
        }
      } catch (err) {
        console.log(`  Auth Tables: ${chalk.yellow('Limited access')}`);
      }

      console.log(chalk.cyan('\n💡 Use specific commands to inspect tables:'));
      console.log(`  ${chalk.gray('bun run db:tables')} - List available tables`);
      console.log(`  ${chalk.gray('bun run db:manager tables --count <table>')} - Count rows in a table`);

    } catch (err) {
      spinner.fail(chalk.red('Failed to retrieve database information'));
      console.error(chalk.red(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`));
    }
  }

  async showTables(schema: string = 'public', showDetails: boolean = false) {
    const spinner = ora(`Fetching tables from schema: ${schema}...`).start();

    try {
      const client = this.manager.getClient();

      // Get tables with additional information
      const { data: tableData, error: tableError } = await client
        .from('information_schema.tables')
        .select('table_name, table_type, table_schema')
        .eq('table_schema', schema)
        .eq('table_type', 'BASE TABLE')
        .order('table_name');

      if (tableError) {
        spinner.fail(chalk.red('Failed to retrieve tables'));
        console.error(chalk.red(`Error: ${tableError.message}`));
        return;
      }

      spinner.succeed(chalk.green(`Found ${tableData?.length || 0} tables in schema: ${schema}`));

      if (!tableData || tableData.length === 0) {
        console.log(chalk.yellow(`No tables found in schema: ${schema}`));
        return;
      }

      if (showDetails) {
        await this.showDetailedTableInfo(tableData, schema);
      } else {
        await this.showSimpleTableList(tableData);
      }

    } catch (err) {
      spinner.fail(chalk.red('Failed to retrieve tables'));
      console.error(chalk.red(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`));
    }
  }

  private async showSimpleTableList(tableData: any[]) {
    console.log(chalk.cyan('\n📋 Tables:'));
    
    const tableRows = [
      [chalk.bold('Table Name'), chalk.bold('Type')]
    ];

    tableData.forEach(table => {
      tableRows.push([
        chalk.green(table.table_name),
        chalk.gray(table.table_type)
      ]);
    });

    console.log(table(tableRows, {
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
      }
    }));
  }

  private async showDetailedTableInfo(tableData: any[], schema: string) {
    console.log(chalk.cyan('\n📋 Detailed Table Information:'));

    for (const tableInfo of tableData) {
      const spinner = ora(`Analyzing table: ${tableInfo.table_name}`).start();
      
      try {
        const client = this.manager.getClient();

        // Get column information
        const { data: columnData, error: columnError } = await client
          .from('information_schema.columns')
          .select('column_name, data_type, is_nullable, column_default')
          .eq('table_schema', schema)
          .eq('table_name', tableInfo.table_name)
          .order('ordinal_position');

        // Try to get row count (this might fail for some tables)
        let rowCount = 'Unknown';
        try {
          const { count, error: countError } = await client
            .from(tableInfo.table_name)
            .select('*', { count: 'exact', head: true });
          
          if (!countError) {
            rowCount = count?.toString() || '0';
          }
        } catch (err) {
          // Ignore count errors
        }

        spinner.succeed(chalk.green(`✓ ${tableInfo.table_name}`));

        console.log(chalk.cyan(`\n  Table: ${chalk.bold(tableInfo.table_name)}`));
        console.log(`  Rows: ${chalk.yellow(rowCount)}`);
        console.log(`  Columns: ${chalk.yellow(columnData?.length || 0)}`);

        if (columnData && columnData.length > 0) {
          const columnRows = [
            [chalk.bold('Column'), chalk.bold('Type'), chalk.bold('Nullable'), chalk.bold('Default')]
          ];

          columnData.forEach(col => {
            columnRows.push([
              chalk.green(col.column_name),
              chalk.cyan(col.data_type),
              col.is_nullable === 'YES' ? chalk.yellow('Yes') : chalk.red('No'),
              col.column_default ? chalk.gray(col.column_default) : chalk.gray('-')
            ]);
          });

          console.log(table(columnRows, {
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
            }
          }));
        }

      } catch (err) {
        spinner.fail(chalk.red(`✗ ${tableInfo.table_name}`));
        console.error(chalk.red(`  Error: ${err instanceof Error ? err.message : 'Unknown error'}`));
      }
    }
  }

  async analyzeTable(tableName: string, schema: string = 'public') {
    const spinner = ora(`Analyzing table: ${tableName}...`).start();

    try {
      const client = this.manager.getClient();

      // Get table structure
      const { data: columnData, error: columnError } = await client
        .from('information_schema.columns')
        .select('*')
        .eq('table_schema', schema)
        .eq('table_name', tableName)
        .order('ordinal_position');

      if (columnError) {
        spinner.fail(chalk.red('Failed to analyze table'));
        console.error(chalk.red(`Error: ${columnError.message}`));
        return;
      }

      // Get constraints
      const { data: constraintData, error: constraintError } = await client
        .from('information_schema.table_constraints')
        .select('constraint_name, constraint_type')
        .eq('table_schema', schema)
        .eq('table_name', tableName);

      spinner.succeed(chalk.green(`Table analysis complete: ${tableName}`));

      console.log(chalk.cyan(`\n🔍 Table Analysis: ${chalk.bold(tableName)}`));
      console.log(`Schema: ${chalk.yellow(schema)}`);
      console.log(`Columns: ${chalk.yellow(columnData?.length || 0)}`);

      if (constraintData && constraintData.length > 0) {
        console.log(`Constraints: ${chalk.yellow(constraintData.length)}`);
        constraintData.forEach(constraint => {
          console.log(`  - ${chalk.green(constraint.constraint_name)} (${chalk.cyan(constraint.constraint_type)})`);
        });
      }

      if (columnData && columnData.length > 0) {
        console.log(chalk.cyan('\n📊 Column Details:'));
        
        const columnRows = [
          [
            chalk.bold('Column'),
            chalk.bold('Type'),
            chalk.bold('Nullable'),
            chalk.bold('Default'),
            chalk.bold('Position')
          ]
        ];

        columnData.forEach(col => {
          columnRows.push([
            chalk.green(col.column_name),
            chalk.cyan(`${col.data_type}${col.character_maximum_length ? `(${col.character_maximum_length})` : ''}`),
            col.is_nullable === 'YES' ? chalk.yellow('Yes') : chalk.red('No'),
            col.column_default ? chalk.gray(col.column_default) : chalk.gray('-'),
            chalk.gray(col.ordinal_position.toString())
          ]);
        });

        console.log(table(columnRows));
      }

    } catch (err) {
      spinner.fail(chalk.red('Failed to analyze table'));
      console.error(chalk.red(`Error: ${err instanceof Error ? err.message : 'Unknown error'}`));
    }
  }
}