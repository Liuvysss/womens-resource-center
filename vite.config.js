import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        getHelp: resolve(__dirname, 'pages/get-help.html'),
        heal: resolve(__dirname, 'pages/heal.html'),
        about: resolve(__dirname, 'pages/about.html'),
        donate: resolve(__dirname, 'pages/donate.html'),
      },
    },
  },
});
