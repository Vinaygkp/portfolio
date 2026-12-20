import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import { pathToFileURL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

// Dev server middleware: serves /api/* routes during local `npm run dev`
function apiDevPlugin() {
  return {
    name: 'api-dev-server',
    configureServer(server: any) {
      server.middlewares.use(async (req: any, res: any, next: any) => {
        const cleanUrl = (req.url || '').split('?')[0];
        const routeMap: Record<string, string> = {
          '/api/visits': 'api/visits.js',
          '/api/visitors': 'api/visits.js',
          '/api/admin/login': 'api/admin/login.js',
          '/api/admin/logout': 'api/admin/logout.js',
          '/api/admin/session': 'api/admin/session.js',
          '/api/admin/analytics': 'api/admin/analytics.js',
        };
        const targetModule = routeMap[cleanUrl];

        if (targetModule) {
          try {
            const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');
            if (env.UPSTASH_REDIS_REST_URL) process.env.UPSTASH_REDIS_REST_URL = env.UPSTASH_REDIS_REST_URL;
            if (env.UPSTASH_REDIS_REST_TOKEN) process.env.UPSTASH_REDIS_REST_TOKEN = env.UPSTASH_REDIS_REST_TOKEN;
            if (env.ADMIN_PASSWORD) process.env.ADMIN_PASSWORD = env.ADMIN_PASSWORD;
            if (env.ADMIN_SESSION_SECRET) process.env.ADMIN_SESSION_SECRET = env.ADMIN_SESSION_SECRET;

            const moduleUrl = pathToFileURL(path.resolve(process.cwd(), targetModule)).href;
            const { default: handler } = await import(/* @vite-ignore */ moduleUrl);

            const executeHandler = async (bodyContent: string) => {
              req.body = bodyContent;
              if (!res.status) {
                res.status = (code: number) => { res.statusCode = code; return res; };
              }
              if (!res.json) {
                res.json = (data: any) => {
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(data));
                  return res;
                };
              }
              await handler(req, res);
            };

            if (req.method === 'POST' || req.method === 'PUT') {
              let body = '';
              req.on('data', (chunk: any) => { body += chunk; });
              req.on('end', async () => {
                await executeHandler(body);
              });
            } else {
              await executeHandler('');
            }
          } catch (err) {
            next(err);
          }
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    apiDevPlugin(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
