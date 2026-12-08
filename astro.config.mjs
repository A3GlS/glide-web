import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.glidesrc.com',
  output: 'static',
  adapter: vercel(),
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'never',
  },
});
