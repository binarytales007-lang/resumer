import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import type { IncomingMessage, ServerResponse } from 'node:http';

function readJsonBody(req: IncomingMessage): Promise<unknown> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      if (chunks.length === 0) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function localApiProxyPlugin(openRouterKey: string): Plugin {
  return {
    name: 'local-api-proxy',
    configureServer(server) {
      if (openRouterKey) {
        process.env.OPENROUTER_API_KEY = openRouterKey;
      }

      server.middlewares.use('/api/generate', async (req: IncomingMessage, res: ServerResponse) => {
        try {
          const body = req.method === 'POST' ? await readJsonBody(req) : {};
          const mod = await server.ssrLoadModule('/api/generate.ts');

          const vercelReq = Object.assign(req, { body });
          const vercelRes = Object.assign(res, {
            status(code: number) {
              res.statusCode = code;
              return vercelRes;
            },
            json(payload: unknown) {
              if (!res.headersSent) {
                res.setHeader('Content-Type', 'application/json');
              }
              res.end(JSON.stringify(payload));
              return vercelRes;
            },
          });

          await mod.default(vercelReq, vercelRes);
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Local API proxy error',
            })
          );
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), localApiProxyPlugin(env.OPENROUTER_API_KEY ?? '')],
  };
});
