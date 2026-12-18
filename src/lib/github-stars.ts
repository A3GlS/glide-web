const REPO = 'SrivarsanK/Glide';
const FALLBACK_STARS = 253;
const MEMORY_TTL_MS = 60_000;

export interface StarLookupResult {
  stars: number;
  source: 'github-api' | 'ungh' | 'shields' | 'github-html' | 'fallback';
  fetchedAt: number;
}

let cached: StarLookupResult | null = null;
let inflight: Promise<StarLookupResult> | null = null;

function parseCount(raw: unknown): number | null {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw >= 0) {
    return Math.round(raw);
  }
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toLowerCase().replace(/,/g, '');
  const match = cleaned.match(/^(\d+(?:\.\d+)?)([km])?$/);
  if (!match) return null;
  const num = Number(match[1]);
  if (!Number.isFinite(num)) return null;
  const mult = match[2] === 'm' ? 1_000_000 : match[2] === 'k' ? 1_000 : 1;
  return Math.round(num * mult);
}

async function fetchFromGitHubApi(): Promise<number | null> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'glidesrc-web',
  };
  const token =
    (typeof process !== 'undefined' && (process.env.GITHUB_TOKEN || process.env.GH_TOKEN)) || '';
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`https://api.github.com/repos/${REPO}`, {
    headers,
    signal: AbortSignal.timeout(3500),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { stargazers_count?: unknown };
  return parseCount(data?.stargazers_count);
}

async function fetchFromUngh(): Promise<number | null> {
  const res = await fetch(`https://ungh.cc/repos/${REPO}`, {
    headers: { Accept: 'application/json', 'User-Agent': 'glidesrc-web' },
    signal: AbortSignal.timeout(3500),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { repo?: { stars?: unknown } };
  return parseCount(data?.repo?.stars);
}

async function fetchFromShields(): Promise<number | null> {
  const res = await fetch(`https://img.shields.io/github/stars/${REPO}.json`, {
    headers: { Accept: 'application/json', 'User-Agent': 'glidesrc-web' },
    signal: AbortSignal.timeout(3500),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { value?: unknown; message?: unknown };
  return parseCount(data?.value ?? data?.message);
}

async function fetchFromGitHubHtml(): Promise<number | null> {
  const res = await fetch(`https://github.com/${REPO}`, {
    headers: {
      Accept: 'text/html',
      'User-Agent': 'glidesrc-web',
    },
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) return null;
  const html = await res.text();
  const byJson = html.match(/"stargazerCount"\s*:\s*(\d+)/);
  if (byJson) return parseCount(byJson[1]);
  const byId = html.match(/id="repo-stars-counter-star"[^>]*?(?:title|aria-label)="([\d,]+)/i);
  if (byId) return parseCount(byId[1]);
  const bySocial = html.match(/(\d[\d,]*)\s+users starred this repository/i);
  if (bySocial) return parseCount(bySocial[1]);
  return null;
}

async function resolveFreshStars(): Promise<StarLookupResult> {
  const providers: Array<{
    name: StarLookupResult['source'];
    fn: () => Promise<number | null>;
  }> = [
    { name: 'github-api', fn: fetchFromGitHubApi },
    { name: 'ungh', fn: fetchFromUngh },
    { name: 'shields', fn: fetchFromShields },
    { name: 'github-html', fn: fetchFromGitHubHtml },
  ];

  for (const provider of providers) {
    try {
      const stars = await provider.fn();
      if (stars !== null && stars > 0) {
        return { stars, source: provider.name, fetchedAt: Date.now() };
      }
    } catch {
      // Try next upstream provider
    }
  }

  return {
    stars: cached?.stars ?? FALLBACK_STARS,
    source: 'fallback',
    fetchedAt: Date.now(),
  };
}

export async function getLiveGitHubStars(forceRefresh = false): Promise<StarLookupResult> {
  const now = Date.now();
  if (!forceRefresh && cached && now - cached.fetchedAt < MEMORY_TTL_MS) {
    return cached;
  }

  if (!inflight) {
    inflight = resolveFreshStars()
      .then((result) => {
        if (result.source !== 'fallback' || !cached) {
          cached = result;
        }
        return cached ?? result;
      })
      .finally(() => {
        inflight = null;
      });
  }

  return inflight;
}

export function formatStarCount(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(n);
}
