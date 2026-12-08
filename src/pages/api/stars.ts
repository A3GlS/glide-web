import type { APIRoute } from 'astro';
import { getLiveGitHubStars } from '../../lib/github-stars';

export const prerender = false;

export const GET: APIRoute = async () => {
  const result = await getLiveGitHubStars();
  return new Response(
    JSON.stringify({
      ok: true,
      stars: result.stars,
      source: result.source,
      fetchedAt: result.fetchedAt,
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60, s-maxage=60, stale-while-revalidate=300',
      },
    }
  );
};
