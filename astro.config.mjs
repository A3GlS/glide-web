import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.glidesrc.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'never',
  },
});
