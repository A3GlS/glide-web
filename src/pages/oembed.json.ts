import type { APIRoute } from 'astro';

const SITE = 'https://www.glidesrc.com';

export const GET: APIRoute = () => {
  const payload = {
    version: '1.0',
    type: 'link',
    title: 'Glide: Visual Editor for React, Vue, Svelte, Astro & Next.js',
    description:
      'Open-source (Apache 2.0) local Hybrid Studio visual editor for Vite 6–8 and Next.js. Frozen artboards, Live Preview, splice-only atomic AST diffs with STALE_DIGEST checks, and 18 zero-SDK MCP tools.',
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
