import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://glidesrc.vercel.app',
  output: 'static',
  build: {
    inlineStylesheets: 'never',
  },
});
