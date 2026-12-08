import type { APIRoute } from 'astro';

const SITE = 'https://www.glidesrc.com';
const LASTMOD = new Date().toISOString().split('T')[0];

const URLS = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/install', changefreq: 'weekly', priority: '0.9' },
  { path: '/docs', changefreq: 'weekly', priority: '0.9' },
  { path: '/faq', changefreq: 'monthly', priority: '0.8' },
  ...['workspace', 'editing', 'agents', 'configuration', 'troubleshooting'].map((p) => ({
    path: `/docs/${p}`,
    changefreq: 'weekly',
    priority: '0.8',
  })),
  { path: '/contact', changefreq: 'monthly', priority: '0.7' },
];

export const GET: APIRoute = () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${URLS.map(
  (u) => `  <url>
    <loc>${SITE}${u.path}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
).join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
