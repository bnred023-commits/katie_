// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://bnred023-commits.github.io',
  base: isDev ? '/' : '/katie_',
  devToolbar: {
    enabled: false,
  },
});