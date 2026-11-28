import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://glide-web-blush.vercel.app',
  output: 'static',
  build: {
    inlineStylesheets: 'never',
  },
});
