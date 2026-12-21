import { resolve } from 'path';
import { defineConfig } from 'electron-vite';
import react from '@vitejs/plugin-react';

import { version } from './package.json';

const alias = {
  main: resolve(__dirname, 'src/main'),
  common: resolve(__dirname, 'src/common'),
  renderer: resolve(__dirname, 'src/renderer'),
  assets: resolve(__dirname, 'assets'),
};

export default defineConfig({
  main: {
    resolve: { alias },
    build: {
      rollupOptions: { input: { main: resolve(__dirname, 'src/main/main.ts') } },
    },
  },
  preload: {
    resolve: { alias },
    build: {
      rollupOptions: {
        input: { preload: resolve(__dirname, 'src/main/preload.ts') },
      },
    },
  },
  renderer: {
    root: resolve(__dirname, 'src/renderer'),
    resolve: { alias },
    define: { APP_VERSION: JSON.stringify(version) },
    plugins: [react()],
    build: {
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'src/renderer/index.html'),
          overlay: resolve(__dirname, 'src/renderer/overlay.html'),
        },
      },
    },
  },
});