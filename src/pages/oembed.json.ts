import type { APIRoute } from 'astro';

const SITE = 'https://www.glidesrc.com';

export const GET: APIRoute = () => {
  const payload = {
    version: '1.0',
    type: 'link',
    title: 'Glide: Visual Editor for React, Vue, Svelte, Astro & Next.js',
    description:
      'Open-source local Hybrid Studio visual editor for Vite and Next.js (React, Vue, Svelte, Astro, HTML). Frozen artboards, Live Preview, Design/Code/Tokens tabs, WATCH AST diff drawer, atomic AST diffs, and 18 MCP tools.',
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
