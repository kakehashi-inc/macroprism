import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  base: './',
  root: path.resolve(import.meta.dirname, './src/renderer'),
  build: {
    outDir: path.resolve(import.meta.dirname, './dist/renderer'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: path.resolve(import.meta.dirname, './src/renderer/index.html')
      }
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@renderer': path.resolve(import.meta.dirname, './src/renderer'),
      '@shared': path.resolve(import.meta.dirname, './src/shared')
    }
  },
  server: {
    port: 3001,
    strictPort: true
  }
});
