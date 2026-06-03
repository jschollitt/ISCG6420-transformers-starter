import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    {
      // Vite's SPA fallback returns HTTP 200 + index.html for any missing file.
      // Transformers.js checks for local model files by looking for a 404 status.
      // If it gets a 200 instead, it tries to parse the HTML as JSON and crashes.
      // This plugin intercepts requests for .json and .onnx files and returns a
      // real 404 when the file doesn't exist, so the library correctly falls back
      // to downloading from Hugging Face Hub.
      name: 'model-404-fix',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url.endsWith('.json') || req.url.endsWith('.onnx')) {
            const filePath = path.join(server.config.root, req.url);
            if (!fs.existsSync(filePath)) {
              res.statusCode = 404;
              res.end(JSON.stringify({ error: 'File not found' }));
              return;
            }
          }
          next();
        });
      },
    },
  ],
  server: {
    proxy: {
      // Forwards any request starting with /api to your backend.
      // Change the target URL and port to match your backend server.
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  optimizeDeps: {
    exclude: ['@huggingface/transformers'],
  },
});