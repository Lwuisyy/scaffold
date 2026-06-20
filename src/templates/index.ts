import { nodeApiTemplate } from './node-api.js';
import { reactAppTemplate } from './react-app.js';
import { staticSiteTemplate } from './static-site.js';
import type { Template, TemplateType } from '../types.js';

const templates: Record<TemplateType, Template> = {
  'node-api': nodeApiTemplate,
  'react-app': reactAppTemplate,
  'static-site': staticSiteTemplate,
};

export function getTemplate(type: TemplateType): Template {
  const template = templates[type];
  if (!template) {
    throw new Error(`Unknown template: ${type}`);
  }
  return template;
}

export function listTemplates(): { name: string; value: TemplateType; description: string }[] {
  return (Object.entries(templates) as [TemplateType, Template][]).map(([key, tmpl]) => ({
    name: tmpl.name,
    value: key,
    description: tmpl.description,
  }));
}
