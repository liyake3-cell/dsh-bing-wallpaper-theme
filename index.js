/**
 * Host half of the Bing wallpaper theme bundle.
 *
 * Registers one same-origin route, /api/bing-wallpaper/url, that resolves
 * today's Bing wallpaper image URL from the Node side (no CORS, no API key)
 * and hands it back to the Client, which uses it as the app background.
 */

const URL_ROUTE = '/api/bing-wallpaper/url';
const BING_API = 'https://www.bing.com/HPImageArchive.aspx?format=js&idx=0&n=1&mkt=zh-CN';

function answer(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

async function resolveWallpaperUrl() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(BING_API, { signal: controller.signal, cache: 'no-store' });
    if (!res.ok) throw new Error('Bing wallpaper HTTP ' + res.status);
    const data = await res.json();
    const first = data && data.images && data.images[0];
    if (!first || !first.url) throw new Error('Bing wallpaper response missing image url');
    const url = first.url.startsWith('http') ? first.url : 'https://www.bing.com' + first.url;
    return {
      url,
      copyright: typeof first.copyright === 'string' ? first.copyright : '',
    };
  } finally {
    clearTimeout(timer);
  }
}

export function apply(ctx) {
  ctx.inject(['connection'], (child) => {
    const connection = child.get('connection');
    if (!connection || !connection.fetch || typeof connection.fetch.register !== 'function') return;

    child.effect(() => connection.fetch.register({
      path: URL_ROUTE,
      methods: ['GET', 'HEAD'],
      requestBody: 'buffered',
      async fetch() {
        try {
          const value = await resolveWallpaperUrl();
          return answer({ ok: true, value });
        } catch (error) {
          return answer(
            { ok: false, error: error instanceof Error ? error.message : 'failed' },
            502,
          );
        }
      },
    }), 'bing-wallpaper: wallpaper url route');
  });
}
