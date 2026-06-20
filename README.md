# scaffold

A lightweight CLI tool to scaffold new projects from templates. Stop setting up boilerplate from scratch every time — just run `scaffold create` and get started.

## Installation

```bash
npm install -g scaffold-cli
```

Or use directly with npx:

```bash
npx scaffold-cli create my-project
```

## Usage

### Create a new project (interactive)

```bash
scaffold create
```

You'll be prompted to choose a template, enter a project name, and configure options.

### Create with a project name

```bash
scaffold create my-awesome-app
```

### List available templates

```bash
scaffold list
```

## Templates

| Template | Description | Tech Stack |
|----------|-------------|------------|
| `node-api` | Backend REST API | Express + TypeScript |
| `react-app` | Frontend web app | Vite + React + TypeScript |
| `static-site` | Static website | HTML + CSS + JavaScript |

### Node.js Backend API

A production-ready Express server with TypeScript:

```
my-api/
├── src/
│   ├── index.ts          # Entry point
│   └── routes/
│       └── health.ts     # Health check endpoint
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

### React Web App

A modern React app powered by Vite:

```
my-app/
├── src/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── vite.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

### Static Site

A clean HTML/CSS/JS starter:

```
my-site/
├── css/
│   └── style.css
├── js/
│   └── main.js
├── index.html
├── .gitignore
└── README.md
```

## Development

```bash
# Clone the repo
git clone https://github.com/yourusername/scaffold.git
cd scaffold

# Install dependencies
npm install

# Run in development mode
npm run dev -- create

# Build
npm run build
```

## Adding New Templates

1. Create a new file in `src/templates/` (e.g., `vue-app.ts`)
2. Implement the `Template` interface:

```typescript
import { Template } from '../types.js';

export const vueAppTemplate: Template = {
  name: 'Vue Web App',
  description: 'Vite + Vue + TypeScript frontend app',
  generate(config) {
    return [
      { path: 'package.json', content: '...' },
      // ... more files
    ];
  },
};
```

3. Register it in `src/templates/index.ts`

## License

MIT
