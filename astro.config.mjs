import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://glide-web.vercel.app',
  output: 'static',
  build: {
    inlineStylesheets: 'never',
  },
});
