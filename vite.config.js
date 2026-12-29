import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Entradas estáticas y rutas relativas para GitHub Pages y cPanel.
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        oferta: resolve(import.meta.dirname, 'oferta.html'),
      },
    },
  },
});
