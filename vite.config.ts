import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { execFile } from 'node:child_process';
import path from 'node:path';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'ncert-local-bridge',
      configureServer(server) {
        server.middlewares.use('/local/rebuild', (_req, res) => {
          const script = path.resolve(process.cwd(), 'scripts/compile-vault.py');
          execFile('python3', [script], (err, stdout, stderr) => {
            res.setHeader('Content-Type', 'application/json');
            if (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ ok: false, error: stderr || err.message }));
              return;
            }
            res.end(JSON.stringify({ ok: true, output: stdout.trim() }));
          });
        });
      },
    },
  ],
});
