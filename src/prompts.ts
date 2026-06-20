import inquirer from 'inquirer';
import { listTemplates } from './templates/index.js';
import type { ProjectConfig, TemplateType } from './types.js';

interface PromptAnswers {
  name: string;
  template: TemplateType;
  description: string;
  author: string;
  installDeps?: boolean;
}

export async function promptForConfig(projectName?: string): Promise<ProjectConfig> {
  const templates = listTemplates();

  const answers = await inquirer.prompt<PromptAnswers>([
    {
      type: 'input',
      name: 'name',
      message: 'Project name:',
      default: projectName || 'my-project',
      validate: (input: string) => {
        if (!input.trim()) return 'Project name is required';
        if (!/^[a-z0-9-_]+$/i.test(input)) {
          return 'Project name can only contain letters, numbers, hyphens, and underscores';
        }
        return true;
      },
    },
    {
      type: 'list',
      name: 'template',
      message: 'Select a template:',
      choices: templates.map((t) => ({
        name: `${t.name} - ${t.description}`,
        value: t.value,
      })),
    },
    {
      type: 'input',
      name: 'description',
      message: 'Project description:',
      default: 'A new project',
    },
    {
      type: 'input',
      name: 'author',
      message: 'Author name:',
      default: '',
    },
    {
      type: 'confirm',
      name: 'installDeps',
      message: 'Install dependencies?',
      default: true,
      when: (answers) => answers.template !== 'static-site',
    },
  ]);

  return {
    name: answers.name,
    template: answers.template,
    description: answers.description,
    author: answers.author,
    installDeps: answers.installDeps ?? false,
  };
}
