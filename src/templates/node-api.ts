import { Template } from '../types.js';

export const nodeApiTemplate: Template = {
  name: 'Node.js Backend API',
  description: 'Express + TypeScript backend with project structure',

  generate(config) {
    return [
      {
        path: 'package.json',
        content: JSON.stringify(
          {
            name: config.name,
            version: '1.0.0',
            description: config.description,
            author: config.author,
            type: 'module',
            main: 'dist/index.js',
            scripts: {
              dev: 'tsx watch src/index.ts',
              build: 'tsc',
              start: 'node dist/index.js',
              lint: 'eslint src/',
            },
            dependencies: {
              express: '^4.21.0',
              cors: '^2.8.5',
              dotenv: '^16.4.0',
            },
            devDependencies: {
              '@types/express': '^5.0.0',
              '@types/cors': '^2.8.17',
              '@types/node': '^22.0.0',
              tsx: '^4.19.0',
              typescript: '^5.6.0',
            },
          },
          null,
          2,
        ),
      },
      {
        path: 'tsconfig.json',
        content: JSON.stringify(
          {
            compilerOptions: {
              target: 'ES2022',
              module: 'Node16',
              moduleResolution: 'Node16',
              outDir: './dist',
              rootDir: './src',
              strict: true,
              esModuleInterop: true,
              skipLibCheck: true,
              forceConsistentCasingInFileNames: true,
              resolveJsonModule: true,
              declaration: true,
            },
            include: ['src/**/*'],
            exclude: ['node_modules', 'dist'],
          },
          null,
          2,
        ),
      },
      {
        path: 'src/index.ts',
        content: `import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { healthRouter } from './routes/health.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/health', healthRouter);

// Start server
app.listen(PORT, () => {
  console.log(\`Server running at http://localhost:\${PORT}\`);
});

export default app;
`,
      },
      {
        path: 'src/routes/health.ts',
        content: `import { Router } from 'express';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});
`,
      },
      {
        path: '.env.example',
        content: `PORT=3000
NODE_ENV=development
`,
      },
      {
        path: '.gitignore',
        content: `node_modules/
dist/
.env
*.log
.DS_Store
`,
      },
      {
        path: 'README.md',
        content: `# ${config.name}

${config.description}

## Getting Started

\`\`\`bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
\`\`\`

## Scripts

| Command | Description |
|---------|-------------|
| \`npm run dev\` | Start development server with hot reload |
| \`npm run build\` | Build for production |
| \`npm start\` | Start production server |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | \`/health\` | Health check |
`,
      },
    ];
  },
};
