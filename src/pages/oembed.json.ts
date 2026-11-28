import type { APIRoute } from 'astro';

const SITE = 'https://glidesrc.vercel.app';

export const GET: APIRoute = () => {
  const payload = {
    version: '1.0',
    type: 'link',
    title: 'Glide: Visual Editor for React, Vue, Svelte & Astro',
    description:
      'Open-source local visual editor for Vite, React, Vue, Svelte, Astro, and HTML. Click live elements on your dev server and write atomic AST diffs to source.',
    author_name: 'Srivarsan Kannan',
    author_url: 'https://srivarsank.github.io/',
    provider_name: 'Glide',
    provider_url: `${SITE}/`,
    thumbnail_url: `${SITE}/assets/social-preview.png`,
    thumbnail_width: 1280,
    thumbnail_height: 640,
    cache_age: 86400,
  };

  return new Response(JSON.stringify(payload, null, 2) + '\n', {
    headers: {
      'Content-Type': 'application/json+oembed; charset=utf-8',
    },
  });
};
