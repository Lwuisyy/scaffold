import path from 'path';
import fs from 'fs-extra';
import { execSync } from 'child_process';
import ora from 'ora';
import chalk from 'chalk';
import { getTemplate } from './templates/index.js';
import type { ProjectConfig } from './types.js';

export async function generateProject(config: ProjectConfig): Promise<void> {
  const projectDir = path.resolve(process.cwd(), config.name);

  // Check if directory already exists
  if (await fs.pathExists(projectDir)) {
    console.error(chalk.red(`\nError: Directory "${config.name}" already exists.`));
    process.exit(1);
  }

  // Get template and generate files
  const template = getTemplate(config.template);
  const files = template.generate(config);

  // Create project directory
  const spinner = ora('Creating project structure...').start();

  try {
    await fs.ensureDir(projectDir);

    // Write all files
    for (const file of files) {
      const filePath = path.join(projectDir, file.path);
      await fs.ensureDir(path.dirname(filePath));
      await fs.writeFile(filePath, file.content, 'utf-8');
    }

    spinner.succeed('Project structure created');
  } catch (error) {
    spinner.fail('Failed to create project structure');
    throw error;
  }

  // Install dependencies
  if (config.installDeps) {
    const installSpinner = ora('Installing dependencies...').start();

    try {
      execSync('npm install', {
        cwd: projectDir,
        stdio: 'pipe',
      });
      installSpinner.succeed('Dependencies installed');
    } catch (error) {
      installSpinner.fail('Failed to install dependencies (you can run `npm install` manually)');
    }
  }

  // Print success message
  console.log(chalk.green('\nProject created successfully!'));
  console.log(chalk.cyan('\nNext steps:'));
  console.log(chalk.white(`  cd ${config.name}`));

  if (!config.installDeps && config.template !== 'static-site') {
    console.log(chalk.white('  npm install'));
  }

  if (config.template === 'node-api') {
    console.log(chalk.white('  npm run dev'));
    console.log(chalk.dim('  # Server will start at http://localhost:3000'));
  } else if (config.template === 'react-app') {
    console.log(chalk.white('  npm run dev'));
    console.log(chalk.dim('  # Vite dev server will start'));
  } else {
    console.log(chalk.white('  npx serve'));
    console.log(chalk.dim('  # Or open index.html in your browser'));
  }
}
