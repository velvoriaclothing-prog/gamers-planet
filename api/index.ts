import type { Request, Response } from 'express';
import { createBaseApp } from '../server/app.js';

const app = createBaseApp();

app.use((err: any, _req: Request, res: Response, _next: any) => {
  console.error('Unhandled API error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err?.message || 'An unexpected error occurred.'
  });
});

function normalizeApiRequestUrl(req: Request): void {
  const rawUrl = req.url || '/';
  let parsed: URL;
  try {
    parsed = new URL(rawUrl, 'http://localhost');
  } catch {
    return;
  }

  // Extract forwarded path from Vercel rewrite (?__path=...) or catch-all (?path=...)
  const forwardedPath =
    parsed.searchParams.get('__path') ||
    parsed.searchParams.getAll('path').filter(Boolean).join('/');

  if (parsed.searchParams.has('__path')) {
    parsed.searchParams.delete('__path');
  }
  if (parsed.searchParams.has('path') && rawUrl.includes('[...path]')) {
    parsed.searchParams.delete('path');
  }

  let targetPath = parsed.pathname || '/';

  if (forwardedPath) {
    const cleanSub = forwardedPath.replace(/^\/+/, '').replace(/^api\//i, '');
    targetPath = cleanSub ? `/api/${cleanSub}` : '/api';
  } else {
    const origUrl =
      (req.headers['x-vercel-original-url'] as string | undefined) ||
      (req.headers['x-forwarded-uri'] as string | undefined) ||
      (req.headers['x-invoke-path'] as string | undefined);

    if (
      origUrl &&
      (targetPath === '/api/index' || targetPath === '/api' || targetPath === '/index')
    ) {
      try {
        const origParsed = new URL(origUrl, 'http://localhost');
        if (origParsed.pathname && origParsed.pathname !== '/api/index') {
          targetPath = origParsed.pathname;
        }
      } catch {
        // Ignore malformed header URL
      }
    }

    // Ensure Express /api mount ALWAYS sees /api prefix even if Vercel strips /api
    if (
      targetPath !== '/robots.txt' &&
      targetPath !== '/sitemap.xml' &&
      !targetPath.startsWith('/uploads/') &&
      !targetPath.startsWith('/api')
    ) {
      targetPath = targetPath === '/' ? '/api' : `/api${targetPath.startsWith('/') ? '' : '/'}${targetPath}`;
    }
  }

  const remainingSearch = parsed.searchParams.toString();
  const normalized = `${targetPath}${remainingSearch ? `?${remainingSearch}` : ''}`;

  req.url = normalized;
  (req as any).originalUrl = normalized;

  // Preserve pre-parsed body if serverless runtime consumed request stream before Express
  if (req.body !== undefined && !(req as any)._body) {
    (req as any)._body = true;
  }
}

export default function handler(req: Request, res: Response) {
  normalizeApiRequestUrl(req);
  return app(req, res);
}
