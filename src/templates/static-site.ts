import { Template } from '../types.js';

export const staticSiteTemplate: Template = {
  name: 'Static Site',
  description: 'Vanilla HTML, CSS, and JavaScript site',

  generate(config) {
    return [
      {
        path: 'index.html',
        content: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${config.name}</title>
    <link rel="stylesheet" href="css/style.css" />
  </head>
  <body>
    <header>
      <h1>${config.name}</h1>
      <p>${config.description}</p>
    </header>

    <main>
      <section class="hero">
        <h2>Welcome</h2>
        <p>Edit this file to start building your site.</p>
      </section>
    </main>

    <footer>
      <p>&copy; ${new Date().getFullYear()} ${config.author || config.name}</p>
    </footer>

    <script src="js/main.js"></script>
  </body>
</html>
`,
      },
      {
        path: 'css/style.css',
        content: `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  color: #333;
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

header {
  text-align: center;
  margin-bottom: 3rem;
}

header h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

header p {
  color: #666;
}

.hero {
  text-align: center;
  padding: 3rem 0;
}

.hero h2 {
  margin-bottom: 1rem;
}

footer {
  text-align: center;
  margin-top: 3rem;
  padding-top: 1rem;
  border-top: 1px solid #eee;
  color: #666;
}
`,
      },
      {
        path: 'js/main.js',
        content: `// ${config.name} - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
  console.log('${config.name} loaded!');
});
`,
      },
      {
        path: '.gitignore',
        content: `.DS_Store
*.log
`,
      },
      {
        path: 'README.md',
        content: `# ${config.name}

${config.description}

## Getting Started

Open \`index.html\` in your browser, or use a local server:

\`\`\`bash
# Using Python
python -m http.server 8000

# Using Node.js (npx)
npx serve
\`\`\`

Then visit http://localhost:8000
`,
      },
    ];
  },
};
