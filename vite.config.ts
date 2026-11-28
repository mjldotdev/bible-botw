import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('biblicalWorldGeo.json')) return 'world-geo';
          if (id.includes('/src/data/books/')) return 'bible-canon';
          if (id.includes('/src/data/paths/')) return 'hero-paths';
          if (id.includes('node_modules/react')) return 'react-vendor';
        },
      },
    },
  },
});
