import { analyze, lookupNetwork, lookupRegistration, resolveAddress, splitHost } from './scan.js';
import { landingPage, toolPage, notFoundPage } from './pages.js';
import { FONTS } from './fonts.js';

const CSP = [
  "default-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  'font-src \'self\'',
  "img-src 'self' data:",
  "script-src 'self' 'unsafe-inline'",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
].join('; ');

const HTML_HEADERS = {
  'content-type': 'text/html; charset=utf-8',
  'cache-control': 'no-cache',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'no-referrer',
  'content-security-policy': CSP,
};

function html(body, status = 200) {
  return new Response(body, { status, headers: HTML_HEADERS });
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') return new Response(null, { status: 204 });

    if (url.pathname === '/api/scan') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return json({ ok: false, error: 'method' }, 405);
      }
      let raw = url.searchParams.get('url') || '';
      if (!raw && request.method === 'POST') {
        try {
          const body = await request.json();
          raw = String((body && body.url) || '');
        } catch {
          raw = '';
        }
      }
      const result = await analyze(raw);
      return result.ok ? json(result) : json({ ok: false, error: result.error }, 400);
    }

    if (url.pathname === '/' || url.pathname === '/index.html') return html(landingPage());
    if (url.pathname === '/check' || url.pathname === '/check/') return html(toolPage());
    if (url.pathname.startsWith('/f/')) {
      const b64 = FONTS[url.pathname.slice(3)];
      if (b64) {
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new Response(bytes, { headers: { 'content-type': 'font/woff2', 'cache-control': 'public, max-age=31536000, immutable' } });
      }
      return new Response('Not found', { status: 404 });
    }

    if (url.pathname === '/healthz') return json({ ok: true, service: 'aman' });

    if (url.pathname === '/api/debug') {
      const host = (url.searchParams.get('host') || '').toLowerCase();
      if (!host) return json({ ok: false, error: 'host required' }, 400);
      const parsed = splitHost(host);
      const dns = await resolveAddress(parsed.host);
      const reg = await lookupRegistration(parsed.registrable, parsed.suffix);
      const net = dns.status === 'ok' ? await lookupNetwork(dns.ip) : { status: 'skipped' };
      return json({ ok: true, parsed, dns, reg, net });
    }

    return html(notFoundPage(), 404);
  },
};
