import { Command } from 'commander';
import chalk from 'chalk';
import { promptForConfig } from './prompts.js';
import { generateProject } from './generator.js';
import { listTemplates } from './templates/index.js';

const program = new Command();

program
  .name('scaffold')
  .description('A lightweight CLI tool to scaffold new projects from templates')
  .version('1.0.0');

program
  .command('create [name]')
  .description('Create a new project from a template')
  .option('-t, --template <template>', 'Template to use (node-api, react-app, static-site)')
  .option('--no-install', 'Skip dependency installation')
  .action(async (name?: string, options?: { template?: string; install?: boolean }) => {
    try {
      console.log(chalk.cyan.bold('\n  scaffold - Project Scaffolder\n'));

      const config = await promptForConfig(name);

      // Override with CLI options if provided
      if (options?.template) {
        config.template = options.template as typeof config.template;
      }
      if (options?.install === false) {
        config.installDeps = false;
      }

      await generateProject(config);
    } catch (error) {
      if (error instanceof Error && error.message.includes('User force closed')) {
        console.log(chalk.yellow('\nAborted.'));
        process.exit(0);
      }
      console.error(chalk.red('\nAn error occurred:'), error);
      process.exit(1);
    }
  });

program
  .command('list')
  .description('List available templates')
  .action(() => {
    console.log(chalk.cyan.bold('\n  Available Templates\n'));

    const templates = listTemplates();
    for (const tmpl of templates) {
      console.log(chalk.green(`  ${tmpl.value}`));
      console.log(chalk.white(`    ${tmpl.name}`));
      console.log(chalk.dim(`    ${tmpl.description}\n`));
    }
  });

program.parse();
