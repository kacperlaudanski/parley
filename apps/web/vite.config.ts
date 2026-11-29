import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { postcssPlugins } from './src/theme/postcss';

export default defineConfig({
  plugins: [react()],
  css: {
    postcss: { plugins: postcssPlugins },
  },
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:3000' },
  },
});
