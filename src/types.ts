export interface ProjectConfig {
  name: string;
  template: TemplateType;
  description: string;
  author: string;
  installDeps: boolean;
}

export type TemplateType = 'node-api' | 'react-app' | 'static-site';

export interface TemplateFile {
  path: string;
  content: string;
}

export interface Template {
  name: string;
  description: string;
  generate: (config: ProjectConfig) => TemplateFile[];
}
