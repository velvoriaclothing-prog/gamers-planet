import express from 'express';
import path from 'path';
import fs from 'fs';
import apiRouter from './routes.js';
import { dbService } from './db.js';
import { ROOT_DIR, UPLOADS_DIR } from './paths.js';

// Per-IP sliding window rate limiter for public /api routes
const apiRateBuckets = new Map<string, number[]>();
const API_WINDOW_MS = 60 * 1000;
const API_MAX_REQUESTS_PER_WINDOW = 120;

const BLOCKED_BOT_UA_RE =
  /sqlmap|nikto|wpscan|gobuster|dirbuster|ffuf|feroxbuster|nuclei|nmap|masscan|zgrab|scrapy|python-requests|python-urllib|pycurl|aiohttp|httpx|go-http-client|\bwget\b|headlesschrome|puppeteer|playwright|selenium|gptbot|ccbot|bytespider|claudebot|anthropic-ai|semrushbot|ahrefsbot|mj12bot|dotbot|httrack/i;

const SENSITIVE_PATH_RE =
  /^\/(\.env|\.git|data|server|node_modules|firestore\.rules|package(-lock)?\.json|tsconfig\.json|vercel\.json)(\/|$)/i;

const DANGEROUS_EXT_RE = /\.(env|git|rules|bak|sql|sqlite|log|map)$/i;

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function containsUnsafePayload(value: unknown, depth = 0): string | null {
  if (depth > 8 || value === null || value === undefined) return null;

  if (typeof value === 'string') {
    if (value.includes('\0')) return 'Null byte detected';
    return null;
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const err = containsUnsafePayload(item, depth + 1);
      if (err) return err;
    }
    return null;
  }

  if (typeof value === 'object') {
    for (const key of Object.keys(value as Record<string, unknown>)) {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
        return 'Forbidden prototype key';
      }
      if (key.startsWith('$')) {
        return 'Forbidden operator key';
      }
      const err = containsUnsafePayload((value as Record<string, unknown>)[key], depth + 1);
      if (err) return err;
    }
  }

  return null;
}

export function createBaseApp() {
  const app = express();

  // Security: Disable x-powered-by header
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Path traversal & sensitive source/config blocker
  app.use((req, res, next) => {
    const rawUrl = req.originalUrl || req.url || '';
    let decodedPath = req.path || '';
    try {
      decodedPath = decodeURIComponent(req.path || '');
    } catch {
      res.status(400).json({ error: 'Malformed request path' });
      return;
    }

    if (
      rawUrl.includes('..') ||
      decodedPath.includes('..') ||
      rawUrl.includes('\0') ||
      SENSITIVE_PATH_RE.test(decodedPath) ||
      DANGEROUS_EXT_RE.test(decodedPath)
    ) {
      res.status(403).json({ error: 'Access denied' });
      return;
    }

    next();
  });

  // Security headers middleware (iframe-compatible for AI Studio preview)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    next();
  });

  // Anti-scraping & scanner blocker on API/uploads endpoints
  app.use('/api', (req, res, next) => {
    const ua = String(req.headers['user-agent'] || '');
    if (BLOCKED_BOT_UA_RE.test(ua)) {
      res.status(403).json({ error: 'Automated scraping or scanning is prohibited.' });
      return;
    }

    // Prevent indexing or caching of API payloads
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet');

    // General sliding-window IP rate limit
    const ip = getClientIp(req);
    const now = Date.now();
    const recent = (apiRateBuckets.get(ip) || []).filter((ts) => now - ts < API_WINDOW_MS);
    if (recent.length >= API_MAX_REQUESTS_PER_WINDOW) {
      res.setHeader('Retry-After', '60');
      res.status(429).json({ error: 'Rate limit exceeded. Please slow down and try again shortly.' });
      return;
    }
    recent.push(now);
    apiRateBuckets.set(ip, recent);

    // Opportunistic cleanup so memory stays bounded
    if (apiRateBuckets.size > 2000) {
      for (const [k, timestamps] of apiRateBuckets.entries()) {
        if (timestamps.length === 0 || now - timestamps[timestamps.length - 1] > API_WINDOW_MS) {
          apiRateBuckets.delete(k);
        }
      }
    }

    next();
  });

  // Body parsers (keep JSON parse safe; prototype pollution prevented by inspector below)
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true, limit: '20mb' }));

  // Handle malformed JSON cleanly without stack disclosure
  app.use((err: any, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err && err.type === 'entity.parse.failed') {
      res.status(400).json({ error: 'Invalid JSON request body' });
      return;
    }
    next(err);
  });

  // Anti-NoSQL-injection & anti-prototype-pollution guard across all API inputs
  app.use('/api', (req, res, next) => {
    const rawBodyErr = containsUnsafePayload(req.body);
    if (rawBodyErr) {
      res.status(400).json({ error: 'Rejected unsafe request payload' });
      return;
    }
    const rawQueryErr = containsUnsafePayload(req.query);
    if (rawQueryErr) {
      res.status(400).json({ error: 'Rejected unsafe query parameter' });
      return;
    }
    next();
  });

  // Serve uploaded assets statically
  app.use('/uploads', express.static(UPLOADS_DIR, {
    maxAge: '1d',
    immutable: false,
    dotfiles: 'deny'
  }));

  // Serve static public assets (robots.txt, favicon)
  const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
  if (fs.existsSync(PUBLIC_DIR)) {
    app.use(express.static(PUBLIC_DIR, { dotfiles: 'deny' }));
  }

  app.get('/robots.txt', (_req, res) => {
    const robotsPath = path.resolve(ROOT_DIR, 'public/robots.txt');
    if (fs.existsSync(robotsPath)) {
      res.type('text/plain').sendFile(robotsPath);
    } else {
      res.type('text/plain').send('User-agent: *\nDisallow: /api/\nDisallow: /data/\n');
    }
  });

  app.get('/sitemap.xml', (_req, res) => {
    const sitemapPath = path.resolve(ROOT_DIR, 'public/sitemap.xml');
    if (fs.existsSync(sitemapPath)) {
      res.type('application/xml').sendFile(sitemapPath);
    } else {
      res.status(404).end();
    }
  });

  // Ensure DB/Firestore initialization completes before serving API requests (important for serverless cold starts)
  app.use('/api', async (_req, _res, next) => {
    try {
      await dbService.ensureInitialized();
    } catch {
      // Fall back to local/seed database if Firebase fails
    }
    next();
  });

  // API Routes
  app.use('/api', apiRouter);

  // Explicit 404 for unmatched /api requests
  app.use('/api', (_req: express.Request, res: express.Response) => {
    res.status(404).json({ error: 'API endpoint not found' });
  });

  return app;
}
