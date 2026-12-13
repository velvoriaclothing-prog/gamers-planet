import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { Router } from 'express';
import type { Request, Response } from 'express';
import multer from 'multer';
import { dbService } from './db.js';
import {
  checkAdminCredential,
  checkRateLimit,
  recordFailedAttempt,
  resetFailedAttempts,
  createSessionToken,
  invalidateSessionToken,
  validateSessionToken,
  requireAdminAuth,
  hashPassword,
  checkChannelsPassword,
  checkChannelsRateLimit,
  recordChannelsFailedAttempt,
  resetChannelsFailedAttempts,
  createChannelsSessionToken,
  invalidateChannelsSessionToken,
  requireChannelsOrAdminAuth
} from './auth.js';
import {
  testGitHubConnection,
  uploadFileToGitHub,
  syncAllUploadsToGitHub
} from './githubSync.js';

import {
  UPLOADS_DIR,
  BUNDLE_UPLOADS,
  REVIEW_UPLOADS,
  CHANNELS_UPLOADS,
  GENERAL_UPLOADS,
  ensureDirSafe
} from './paths.js';

const router = Router();

const SAFE_ID_RE = /^[a-zA-Z0-9_-]{1,128}$/;

function isSafeId(id: string | undefined): id is string {
  return typeof id === 'string' && SAFE_ID_RE.test(id);
}

function sanitizeSafeUrl(input: unknown): string | undefined {
  if (typeof input !== 'string') return undefined;
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^(javascript|vbscript|data:text\/html):/i.test(trimmed)) {
    return undefined;
  }
  return trimmed;
}

function sanitizeSettingsResponse(settings: ReturnType<typeof dbService.getSettings>) {
  return {
    ...settings,
    githubToken: settings.githubToken ? '••••••••' : ''
  };
}

for (const dir of [UPLOADS_DIR, BUNDLE_UPLOADS, REVIEW_UPLOADS, CHANNELS_UPLOADS, GENERAL_UPLOADS]) {
  ensureDirSafe(dir);
}

// Multer storage for bundle assets (cover image or video)
const bundleStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    if (!fs.existsSync(BUNDLE_UPLOADS)) {
      fs.mkdirSync(BUNDLE_UPLOADS, { recursive: true });
    }
    cb(null, BUNDLE_UPLOADS);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `bundle-${cleanBase}-${uniqueSuffix}${ext}`);
  }
});

const bundleUpload = multer({
  storage: bundleStorage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB for video/cover
  fileFilter: (_req, file, cb) => {
    const allowedExts = ['.jpg', '.jpeg', '.png', '.webp', '.mp4', '.webm', '.mov'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedExts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid file type: ${ext}. Allowed: JPG, PNG, WebP, MP4, WebM.`));
    }
  }
});

// Multer storage for review screenshots (batch upload up to 100 images)
const reviewStorage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    if (!fs.existsSync(REVIEW_UPLOADS)) {
      fs.mkdirSync(REVIEW_UPLOADS, { recursive: true });
    }
    cb(null, REVIEW_UPLOADS);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `review-${cleanBase}-${uniqueSuffix}${ext}`);
  }
});

const reviewUpload = multer({
  storage: reviewStorage,
  limits: {
    fileSize: 15 * 1024 * 1024, // 15MB per image
    files: 100 // up to 100 files
  },
  fileFilter: (_req, file, cb) => {
    const allowedExts = ['.jpg', '.jpeg', '.png', '.webp'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedExts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid review image format: ${ext}. Only JPG, JPEG, PNG, and WebP are supported.`));
    }
  }
});

// General Multer storage for media (covers, trailers, thumbnails, screenshots)
const mediaStorage = multer.diskStorage({
  destination: (req, _file, cb) => {
    const rawCategory = (req.query.category as string) || (req.body?.category as string) || 'media';
    const cleanCategory = rawCategory.replace(/[^a-zA-Z0-9_-]/g, '');
    const targetDir = path.resolve(UPLOADS_DIR, cleanCategory);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    cb(null, targetDir);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanBase = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${cleanBase}-${uniqueSuffix}${ext}`);
  }
});

const mediaUpload = multer({
  storage: mediaStorage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB for video/image
  fileFilter: (_req, file, cb) => {
    const allowedExts = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.mp4', '.webm', '.mov', '.mkv', '.avi'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedExts.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error(`Invalid file format: ${ext}. Allowed formats: JPG, PNG, WebP, GIF, SVG, MP4, WebM, MOV.`));
    }
  }
});

// -------------------------------------------------------------
// PUBLIC ROUTES
// -------------------------------------------------------------

// Site health
router.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    bundlesCount: dbService.getBundles().length,
    reviewsCount: dbService.getReviews().length
  });
});

// Real-time synchronization version check (public, ultra-lightweight)
router.get('/sync/version', (_req: Request, res: Response) => {
  try {
    const versionInfo = dbService.getDataVersion();
    res.json(versionInfo);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve sync version' });
  }
});

// Get Public Site Settings (strips sensitive tokens/repo credentials)
router.get('/settings', (_req: Request, res: Response) => {
  try {
    const settings = dbService.getPublicSettings();
    res.json(settings);
  } catch {
    res.status(500).json({ error: 'Failed to retrieve site settings' });
  }
});

// Get Bundles (public, active only)
router.get('/bundles', (_req: Request, res: Response) => {
  try {
    const bundles = dbService.getBundles(false);
    res.json(bundles);
  } catch {
    res.status(500).json({ error: 'Failed to retrieve bundles' });
  }
});

// Get Single Bundle
router.get('/bundles/:id', (req: Request, res: Response) => {
  try {
    if (!isSafeId(req.params.id)) {
      res.status(400).json({ error: 'Invalid bundle identifier' });
      return;
    }
    const bundle = dbService.getBundleById(req.params.id);
    if (!bundle || !bundle.active) {
      res.status(404).json({ error: 'Bundle not found' });
      return;
    }
    res.json(bundle);
  } catch {
    res.status(500).json({ error: 'Failed to retrieve bundle' });
  }
});

// Get Reviews (public, non-hidden)
router.get('/reviews', (_req: Request, res: Response) => {
  try {
    const reviews = dbService.getReviews(false);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve reviews' });
  }
});

// -------------------------------------------------------------
// AUTHENTICATION ROUTES
// -------------------------------------------------------------

router.post('/auth/login', (req: Request, res: Response) => {
  const { code } = req.body;

  // Check rate limit first
  const rateLimitStatus = checkRateLimit(req);
  if (rateLimitStatus.isLocked) {
    res.status(429).json({
      error: `Too many failed login attempts. Account temporarily locked for security. Please try again in ${rateLimitStatus.remainingSeconds} seconds.`,
      lockout: true,
      remainingSeconds: rateLimitStatus.remainingSeconds
    });
    return;
  }

  if (!code || typeof code !== 'string' || code.length > 256) {
    res.status(400).json({ error: 'Valid access code is required' });
    return;
  }

  const isValid = checkAdminCredential(code);

  if (!isValid) {
    const attempt = recordFailedAttempt(req);
    if (attempt.isLocked) {
      res.status(429).json({
        error: `Security lockout: 5 failed attempts reached. Please wait ${attempt.remainingSeconds} seconds before trying again.`,
        lockout: true,
        remainingSeconds: attempt.remainingSeconds
      });
      return;
    }

    res.status(401).json({
      error: `Invalid admin access code. ${attempt.remainingAttempts} attempt(s) remaining before temporary lockout.`,
      remainingAttempts: attempt.remainingAttempts
    });
    return;
  }

  // Success
  resetFailedAttempts(req);
  const token = createSessionToken();

  res.json({
    success: true,
    token,
    message: 'Admin authentication verified successfully.'
  });
});

router.get('/auth/status', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.json({ authenticated: false });
    return;
  }
  const token = authHeader.substring(7).trim();
  const isValid = validateSessionToken(token);
  res.json({ authenticated: isValid });
});

router.post('/auth/logout', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    invalidateSessionToken(token);
  }
  res.json({ success: true, message: 'Logged out successfully' });
});

// -------------------------------------------------------------
// EXCLUSIVE CHANNELS ROUTES (Password Protected)
// -------------------------------------------------------------

// Unlock channels with password (validated server-side)
router.post('/channels/unlock', (req: Request, res: Response) => {
  const { password } = req.body;

  // Check rate limiting
  const rateLimitStatus = checkChannelsRateLimit(req);
  if (rateLimitStatus.isLocked) {
    res.status(429).json({
      error: `Too many failed password attempts. Access temporarily locked. Please try again in ${rateLimitStatus.remainingSeconds} seconds.`,
      lockout: true,
      remainingSeconds: rateLimitStatus.remainingSeconds
    });
    return;
  }

  if (!password || typeof password !== 'string' || password.length > 256) {
    res.status(400).json({ error: 'Valid password is required to unlock channels' });
    return;
  }

  const isValid = checkChannelsPassword(password);

  if (!isValid) {
    const attempt = recordChannelsFailedAttempt(req);
    if (attempt.isLocked) {
      res.status(429).json({
        error: `Security lockout: 5 failed attempts reached. Please wait ${attempt.remainingSeconds} seconds before trying again.`,
        lockout: true,
        remainingSeconds: attempt.remainingSeconds
      });
      return;
    }

    res.status(401).json({
      error: 'Incorrect password. Please try again.',
      remainingAttempts: attempt.remainingAttempts
    });
    return;
  }

  // Success
  resetChannelsFailedAttempts(req);
  const token = createChannelsSessionToken();

  res.json({
    success: true,
    token,
    message: 'Access granted to Exclusive Channels.'
  });
});

// Lock channels (invalidate token)
router.post('/channels/lock', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    invalidateChannelsSessionToken(token);
  }
  res.json({ success: true, message: 'Channels locked successfully' });
});

// Get published channels (requires valid channels token OR admin token)
router.get('/channels', requireChannelsOrAdminAuth, (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.replace('Bearer ', '').trim();
    const isAdmin = validateSessionToken(token);
    // If admin, can see all; if visitor, only published
    const channels = dbService.getChannels(isAdmin);
    res.json(channels);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve channels' });
  }
});

// -------------------------------------------------------------
// PROTECTED ADMIN ROUTES (Require requireAdminAuth)
// -------------------------------------------------------------

// Admin Bundles CRUD
router.get('/admin/bundles', requireAdminAuth, (_req: Request, res: Response) => {
  try {
    const bundles = dbService.getBundles(true);
    res.json(bundles);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve admin bundles' });
  }
});

router.post('/admin/bundles', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const {
      title,
      price,
      originalPrice,
      gameCount,
      shortDescription,
      fullDescription,
      coverImage,
      videoPreview,
      videoPlaylist,
      includedItems,
      category,
      badge,
      featured,
      active,
      popularTitlesPreview,
      gamesList
    } = req.body;

    if (!title || price === undefined || price === '' || price === null) {
      res.status(400).json({ error: 'Title and Price are required' });
      return;
    }

    const parsedPrice = Number(price);
    if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
      res.status(400).json({ error: 'Price must be a valid non-negative number' });
      return;
    }

    const parsedOriginalPrice =
      originalPrice !== undefined && originalPrice !== '' && originalPrice !== null
        ? Number(originalPrice)
        : undefined;

    const items = Array.isArray(includedItems)
      ? includedItems.map((s: unknown) => String(s).trim()).filter(Boolean)
      : typeof includedItems === 'string'
        ? includedItems.split('\n').map(s => s.trim()).filter(Boolean)
        : [];

    const sanitizedPlaylist = Array.isArray(videoPlaylist)
      ? videoPlaylist
          .map((u: unknown) => sanitizeSafeUrl(u))
          .filter((u: string | undefined): u is string => Boolean(u))
      : undefined;

    const safeCover = sanitizeSafeUrl(coverImage);
    const safeVideo = sanitizeSafeUrl(videoPreview);

    const parsedGameCount = Number(gameCount);
    const finalGameCount =
      Number.isFinite(parsedGameCount) && parsedGameCount > 0
        ? parsedGameCount
        : (items.length > 0 ? items.length : 1);

    const sanitizeGamesArray = (arr: unknown) =>
      Array.isArray(arr)
        ? arr
            .filter((g: any) => g && typeof g.title === 'string' && typeof g.coverImage === 'string')
            .map((g: any) => ({
              title: String(g.title).trim(),
              coverImage: sanitizeSafeUrl(g.coverImage) || '',
              genre: g.genre ? String(g.genre).trim() : undefined
            }))
        : undefined;

    const newBundle = dbService.createBundle({
      title: String(title).trim(),
      price: parsedPrice,
      originalPrice: parsedOriginalPrice !== undefined && Number.isFinite(parsedOriginalPrice) && parsedOriginalPrice >= 0 ? parsedOriginalPrice : undefined,
      gameCount: finalGameCount,
      shortDescription: String(shortDescription || '').trim(),
      fullDescription: String(fullDescription || '').trim(),
      coverImage: safeCover ?? '',
      videoPreview: safeVideo || (sanitizedPlaylist?.[0] || ''),
      videoPlaylist: sanitizedPlaylist,
      includedItems: items,
      category: category ? String(category).trim() : undefined,
      badge: badge ? String(badge).trim() : undefined,
      featured: Boolean(featured),
      active: active !== undefined ? Boolean(active) : true,
      popularTitlesPreview: sanitizeGamesArray(popularTitlesPreview),
      gamesList: sanitizeGamesArray(gamesList)
    });

    res.status(201).json(newBundle);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create bundle' });
  }
});

router.put('/admin/bundles/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isSafeId(id)) {
      res.status(400).json({ error: 'Invalid bundle identifier' });
      return;
    }

    const body = req.body || {};
    const updates: Record<string, any> = {};
    if (body.title !== undefined) updates.title = String(body.title).trim();
    if (body.price !== undefined && body.price !== '') {
      const p = Number(body.price);
      if (Number.isFinite(p) && p >= 0) updates.price = p;
    }
    if (body.originalPrice !== undefined) {
      if (body.originalPrice === '' || body.originalPrice === null) {
        updates.originalPrice = undefined;
      } else {
        const op = Number(body.originalPrice);
        if (Number.isFinite(op) && op >= 0) updates.originalPrice = op;
      }
    }
    if (body.gameCount !== undefined && body.gameCount !== '') {
      const gc = Number(body.gameCount);
      if (Number.isFinite(gc) && gc >= 0) updates.gameCount = gc;
    }
    if (body.shortDescription !== undefined) updates.shortDescription = String(body.shortDescription).trim();
    if (body.fullDescription !== undefined) updates.fullDescription = String(body.fullDescription).trim();
    if (body.coverImage !== undefined) {
      const url = sanitizeSafeUrl(body.coverImage);
      if (url !== undefined) updates.coverImage = url;
    }
    if (body.videoPreview !== undefined) {
      const url = sanitizeSafeUrl(body.videoPreview);
      if (url !== undefined) updates.videoPreview = url;
    }
    if (Array.isArray(body.videoPlaylist)) {
      updates.videoPlaylist = body.videoPlaylist
        .map((u: unknown) => sanitizeSafeUrl(u))
        .filter((u: string | undefined): u is string => Boolean(u));
    }
    if (body.includedItems !== undefined) {
      updates.includedItems = Array.isArray(body.includedItems)
        ? body.includedItems.map((s: unknown) => String(s).trim()).filter(Boolean)
        : typeof body.includedItems === 'string'
          ? body.includedItems.split('\n').map((s: string) => s.trim()).filter(Boolean)
          : [];
    }
    if (body.category !== undefined) updates.category = String(body.category).trim();
    if (body.badge !== undefined) updates.badge = String(body.badge).trim();
    if (body.featured !== undefined) updates.featured = Boolean(body.featured);
    if (body.active !== undefined) updates.active = Boolean(body.active);
    if (Array.isArray(body.popularTitlesPreview)) {
      updates.popularTitlesPreview = body.popularTitlesPreview
        .filter((g: any) => g && typeof g.title === 'string' && typeof g.coverImage === 'string')
        .map((g: any) => ({
          title: String(g.title).trim(),
          coverImage: sanitizeSafeUrl(g.coverImage) || '',
          genre: g.genre ? String(g.genre).trim() : undefined
        }));
    }
    if (Array.isArray(body.gamesList)) {
      updates.gamesList = body.gamesList
        .filter((g: any) => g && typeof g.title === 'string' && typeof g.coverImage === 'string')
        .map((g: any) => ({
          title: String(g.title).trim(),
          coverImage: sanitizeSafeUrl(g.coverImage) || '',
          genre: g.genre ? String(g.genre).trim() : undefined
        }));
    }

    const updated = dbService.updateBundle(id, updates);
    if (!updated) {
      res.status(404).json({ error: 'Bundle not found' });
      return;
    }

    res.json(updated);
  } catch {
    res.status(500).json({ error: 'Failed to update bundle' });
  }
});

router.delete('/admin/bundles/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isSafeId(id)) {
      res.status(400).json({ error: 'Invalid bundle identifier' });
      return;
    }
    const deleted = dbService.deleteBundle(id);
    if (!deleted) {
      res.status(404).json({ error: 'Bundle not found' });
      return;
    }
    res.json({ success: true, message: 'Bundle deleted successfully' });
  } catch {
    res.status(500).json({ error: 'Failed to delete bundle' });
  }
});

// Admin Reviews CRUD & Batch Handling
router.get('/admin/reviews', requireAdminAuth, (_req: Request, res: Response) => {
  try {
    const reviews = dbService.getReviews(true);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve reviews' });
  }
});

router.post('/admin/reviews', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { reviewerName, location, gameTitle, title, customerHandle, rating, note, hidden, order, imageUrl } = req.body;
    if (!reviewerName && !customerHandle && !note && !title) {
      res.status(400).json({ error: 'Reviewer name or review note is required' });
      return;
    }

    const safeImageUrl = sanitizeSafeUrl(imageUrl);
    const created = dbService.createReview({
      reviewerName: reviewerName ? String(reviewerName).trim() : (customerHandle ? String(customerHandle).trim() : 'Verified Gamer'),
      location: location ? String(location).trim() : undefined,
      gameTitle: gameTitle ? String(gameTitle).trim() : undefined,
      title: title ? String(title).trim() : undefined,
      customerHandle: customerHandle ? String(customerHandle).trim() : undefined,
      rating: rating ? Math.min(5, Math.max(1, Number(rating) || 5)) : 5,
      note: note ? String(note).trim() : undefined,
      imageUrl: safeImageUrl || undefined,
      hidden: Boolean(hidden),
      order: order !== undefined ? Number(order) : 0
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create review entry' });
  }
});

router.put('/admin/reviews/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isSafeId(id)) {
      res.status(400).json({ error: 'Invalid review identifier' });
      return;
    }
    const body = req.body || {};
    const updates: Record<string, any> = {};
    if (body.reviewerName !== undefined) updates.reviewerName = String(body.reviewerName).trim();
    if (body.customerHandle !== undefined) updates.customerHandle = String(body.customerHandle).trim();
    if (body.location !== undefined) updates.location = String(body.location).trim();
    if (body.gameTitle !== undefined) updates.gameTitle = String(body.gameTitle).trim();
    if (body.title !== undefined) updates.title = String(body.title).trim();
    if (body.note !== undefined) updates.note = String(body.note).trim();
    if (body.rating !== undefined) updates.rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
    if (body.hidden !== undefined) updates.hidden = Boolean(body.hidden);
    if (body.order !== undefined) updates.order = Number(body.order) || 0;
    if (body.imageUrl !== undefined) {
      const url = sanitizeSafeUrl(body.imageUrl);
      if (url !== undefined) updates.imageUrl = url;
    }

    const updated = dbService.updateReview(id, updates);
    if (!updated) {
      res.status(404).json({ error: 'Review not found' });
      return;
    }
    res.json(updated);
  } catch {
    res.status(500).json({ error: 'Failed to update review' });
  }
});

router.delete('/admin/reviews/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isSafeId(id)) {
      res.status(400).json({ error: 'Invalid review identifier' });
      return;
    }
    const deleted = dbService.deleteReview(id);
    if (!deleted) {
      res.status(404).json({ error: 'Review not found' });
      return;
    }
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch {
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

router.post('/admin/reviews/reorder', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { orderedIds } = req.body;
    if (!Array.isArray(orderedIds)) {
      res.status(400).json({ error: 'orderedIds array required' });
      return;
    }
    const updated = dbService.reorderReviews(orderedIds);
    res.json(updated);
  } catch {
    res.status(500).json({ error: 'Failed to reorder reviews' });
  }
});

// Admin Website Settings (authenticated)
router.get('/admin/settings', requireAdminAuth, (_req: Request, res: Response) => {
  try {
    res.json(sanitizeSettingsResponse(dbService.getSettings()));
  } catch {
    res.status(500).json({ error: 'Failed to retrieve admin settings' });
  }
});

router.put('/admin/settings', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const body = req.body || {};
    const updates: Record<string, any> = {};
    const stringFields = [
      'siteTitle',
      'logoText',
      'heroHeading',
      'heroSubtitle',
      'heroCtaText',
      'heroSecondaryText',
      'accentColor',
      'footerText',
      'supportNote',
      'announcementText',
      'channelHandle',
      'channelCustomLabel',
      'githubRepo',
      'githubBranch',
      'githubFolder'
    ];
    for (const field of stringFields) {
      if (body[field] !== undefined) {
        updates[field] = String(body[field]);
      }
    }
    if (body.primaryChannelType !== undefined && ['instagram', 'telegram', 'whatsapp', 'custom'].includes(body.primaryChannelType)) {
      updates.primaryChannelType = body.primaryChannelType;
    }
    if (body.logoImageUrl !== undefined) {
      const safe = sanitizeSafeUrl(body.logoImageUrl);
      if (safe !== undefined) updates.logoImageUrl = safe;
    }
    if (body.heroBackgroundMedia !== undefined) {
      const safe = sanitizeSafeUrl(body.heroBackgroundMedia);
      if (safe !== undefined) updates.heroBackgroundMedia = safe;
    }
    if (body.instagramUrl !== undefined) {
      const safe = sanitizeSafeUrl(body.instagramUrl);
      if (safe !== undefined) updates.instagramUrl = safe;
    }
    if (body.channelUrl !== undefined) {
      const safe = sanitizeSafeUrl(body.channelUrl);
      if (safe !== undefined) updates.channelUrl = safe;
    }
    if (body.githubAutoSync !== undefined) {
      updates.githubAutoSync = Boolean(body.githubAutoSync);
    }
    if (body.githubToken !== undefined && body.githubToken !== '••••••••') {
      updates.githubToken = String(body.githubToken).trim();
    }
    if (body.customTexts && typeof body.customTexts === 'object' && !Array.isArray(body.customTexts)) {
      const safeTexts: Record<string, string> = {};
      for (const [k, v] of Object.entries(body.customTexts)) {
        if (typeof v === 'string') safeTexts[k] = v;
      }
      updates.customTexts = safeTexts;
    }

    const updated = dbService.updateSettings(updates);
    res.json(sanitizeSettingsResponse(updated));
  } catch {
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

// Admin Live Save (atomic update for in-place text & bundle changes)
router.put('/admin/live-save', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { settingsUpdates, bundleUpdates } = req.body || {};
    const safeSettingsUpdates: Record<string, any> | undefined =
      settingsUpdates && typeof settingsUpdates === 'object' && !Array.isArray(settingsUpdates)
        ? {}
        : undefined;

    if (safeSettingsUpdates && settingsUpdates) {
      const allowed = [
        'siteTitle',
        'logoText',
        'heroHeading',
        'heroSubtitle',
        'heroCtaText',
        'heroSecondaryText',
        'accentColor',
        'footerText',
        'supportNote',
        'announcementText',
        'channelHandle',
        'channelCustomLabel'
      ];
      for (const field of allowed) {
        if (settingsUpdates[field] !== undefined) {
          safeSettingsUpdates[field] = String(settingsUpdates[field]);
        }
      }
      if (settingsUpdates.logoImageUrl !== undefined) {
        const safe = sanitizeSafeUrl(settingsUpdates.logoImageUrl);
        if (safe !== undefined) safeSettingsUpdates.logoImageUrl = safe;
      }
      if (settingsUpdates.heroBackgroundMedia !== undefined) {
        const safe = sanitizeSafeUrl(settingsUpdates.heroBackgroundMedia);
        if (safe !== undefined) safeSettingsUpdates.heroBackgroundMedia = safe;
      }
      if (settingsUpdates.instagramUrl !== undefined) {
        const safe = sanitizeSafeUrl(settingsUpdates.instagramUrl);
        if (safe !== undefined) safeSettingsUpdates.instagramUrl = safe;
      }
      if (settingsUpdates.channelUrl !== undefined) {
        const safe = sanitizeSafeUrl(settingsUpdates.channelUrl);
        if (safe !== undefined) safeSettingsUpdates.channelUrl = safe;
      }
      if (settingsUpdates.primaryChannelType && ['instagram', 'telegram', 'whatsapp', 'custom'].includes(settingsUpdates.primaryChannelType)) {
        safeSettingsUpdates.primaryChannelType = settingsUpdates.primaryChannelType;
      }
      if (settingsUpdates.customTexts && typeof settingsUpdates.customTexts === 'object' && !Array.isArray(settingsUpdates.customTexts)) {
        const safeTexts: Record<string, string> = {};
        for (const [k, v] of Object.entries(settingsUpdates.customTexts)) {
          if (typeof v === 'string') safeTexts[k] = v;
        }
        safeSettingsUpdates.customTexts = safeTexts;
      }
    }

    const safeBundleUpdates = Array.isArray(bundleUpdates)
      ? bundleUpdates
          .filter((item: any) => item && isSafeId(item.id) && item.updates && typeof item.updates === 'object')
          .map((item: any) => {
            const u: Record<string, any> = {};
            if (item.updates.title !== undefined) u.title = String(item.updates.title).trim();
            if (item.updates.price !== undefined && item.updates.price !== '') {
              const p = Number(item.updates.price);
              if (Number.isFinite(p) && p >= 0) u.price = p;
            }
            if (item.updates.originalPrice !== undefined) {
              if (item.updates.originalPrice === '' || item.updates.originalPrice === null) {
                u.originalPrice = undefined;
              } else {
                const op = Number(item.updates.originalPrice);
                if (Number.isFinite(op) && op >= 0) u.originalPrice = op;
              }
            }
            if (item.updates.gameCount !== undefined && item.updates.gameCount !== '') {
              const gc = Number(item.updates.gameCount);
              if (Number.isFinite(gc) && gc >= 0) u.gameCount = gc;
            }
            if (item.updates.shortDescription !== undefined) u.shortDescription = String(item.updates.shortDescription).trim();
            if (item.updates.fullDescription !== undefined) u.fullDescription = String(item.updates.fullDescription).trim();
            if (item.updates.badge !== undefined) u.badge = String(item.updates.badge).trim();
            if (item.updates.category !== undefined) u.category = String(item.updates.category).trim();
            if (item.updates.featured !== undefined) u.featured = Boolean(item.updates.featured);
            if (item.updates.active !== undefined) u.active = Boolean(item.updates.active);
            if (item.updates.coverImage !== undefined) {
              const safe = sanitizeSafeUrl(item.updates.coverImage);
              if (safe !== undefined) u.coverImage = safe;
            }
            if (item.updates.videoPreview !== undefined) {
              const safe = sanitizeSafeUrl(item.updates.videoPreview);
              if (safe !== undefined) u.videoPreview = safe;
            }
            if (Array.isArray(item.updates.videoPlaylist)) {
              u.videoPlaylist = item.updates.videoPlaylist
                .map((v: unknown) => sanitizeSafeUrl(v))
                .filter((v: string | undefined): v is string => Boolean(v));
            }
            return { id: item.id, updates: u };
          })
      : undefined;

    const result = dbService.batchLiveSave({ settingsUpdates: safeSettingsUpdates, bundleUpdates: safeBundleUpdates });
    res.json({
      ...result,
      settings: sanitizeSettingsResponse(result.settings)
    });
  } catch {
    res.status(500).json({ error: 'Failed to save live edits' });
  }
});

// Change Admin Access Code
router.post('/admin/change-code', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { currentCode, newCode } = req.body;
    if (!currentCode || !newCode) {
      res.status(400).json({ error: 'Current code and new code are required' });
      return;
    }

    if (!checkAdminCredential(currentCode)) {
      res.status(401).json({ error: 'Current access code is incorrect' });
      return;
    }

    if (String(newCode).trim().length < 4) {
      res.status(400).json({ error: 'New access code must be at least 4 characters long' });
      return;
    }

    const hashed = hashPassword(String(newCode).trim());
    dbService.setCustomPasswordHash(hashed);

    res.json({ success: true, message: 'Admin access code successfully updated!' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to change access code' });
  }
});

// Admin Channels CRUD
router.get('/admin/channels', requireAdminAuth, (_req: Request, res: Response) => {
  try {
    const channels = dbService.getChannels(true);
    res.json(channels);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve admin channels' });
  }
});

router.post('/admin/channels', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { name, platform, description, inviteUrl, thumbnailUrl, category, published, order } = req.body;
    const safeInviteUrl = sanitizeSafeUrl(inviteUrl);
    if (!name || !safeInviteUrl || !platform) {
      res.status(400).json({ error: 'Channel name, platform, and valid invitation URL are required' });
      return;
    }

    const platformStr = String(platform).toLowerCase();
    const validPlatform = (platformStr === 'discord' || platformStr === 'website') ? platformStr : 'telegram';
    const safeThumbnail = sanitizeSafeUrl(thumbnailUrl);

    const created = dbService.createChannel({
      name: String(name).trim(),
      platform: validPlatform as any,
      description: String(description || '').trim(),
      inviteUrl: safeInviteUrl,
      thumbnailUrl: safeThumbnail || undefined,
      category: category ? String(category).trim() : undefined,
      published: published !== undefined ? Boolean(published) : true,
      order: order !== undefined ? Number(order) : 0
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create channel' });
  }
});

router.put('/admin/channels/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isSafeId(id)) {
      res.status(400).json({ error: 'Invalid channel identifier' });
      return;
    }
    const body = req.body || {};
    const updates: Record<string, any> = {};
    if (body.name !== undefined) updates.name = String(body.name).trim();
    if (body.description !== undefined) updates.description = String(body.description).trim();
    if (body.category !== undefined) updates.category = String(body.category).trim();
    if (body.platform !== undefined) {
      const p = String(body.platform).toLowerCase();
      updates.platform = (p === 'discord' || p === 'website') ? p : 'telegram';
    }
    if (body.inviteUrl !== undefined) {
      const safe = sanitizeSafeUrl(body.inviteUrl);
      if (safe !== undefined) updates.inviteUrl = safe;
    }
    if (body.thumbnailUrl !== undefined) {
      const safe = sanitizeSafeUrl(body.thumbnailUrl);
      if (safe !== undefined) updates.thumbnailUrl = safe;
    }
    if (body.order !== undefined) updates.order = Number(body.order) || 0;
    if (body.published !== undefined) updates.published = Boolean(body.published);

    const updated = dbService.updateChannel(id, updates);
    if (!updated) {
      res.status(404).json({ error: 'Channel not found' });
      return;
    }
    res.json(updated);
  } catch {
    res.status(500).json({ error: 'Failed to update channel' });
  }
});

router.delete('/admin/channels/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isSafeId(id)) {
      res.status(400).json({ error: 'Invalid channel identifier' });
      return;
    }
    const deleted = dbService.deleteChannel(id);
    if (!deleted) {
      res.status(404).json({ error: 'Channel not found' });
      return;
    }
    res.json({ success: true, message: 'Channel deleted successfully' });
  } catch {
    res.status(500).json({ error: 'Failed to delete channel' });
  }
});

router.post('/admin/channels/reorder', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { orderedIds } = req.body;
    if (!Array.isArray(orderedIds)) {
      res.status(400).json({ error: 'orderedIds array required' });
      return;
    }
    const updated = dbService.reorderChannels(orderedIds);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to reorder channels' });
  }
});

// Change Channels Access Password
router.post('/admin/change-channels-password', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { newPassword } = req.body;
    if (!newPassword || typeof newPassword !== 'string' || newPassword.trim().length < 2) {
      res.status(400).json({ error: 'New channels password must be at least 2 characters long' });
      return;
    }

    const hashed = hashPassword(String(newPassword).trim());
    dbService.setChannelsPasswordHash(hashed);

    res.json({ success: true, message: 'Channels access password successfully updated!' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to change channels password' });
  }
});

// -------------------------------------------------------------
// -------------------------------------------------------------
// FILE UPLOAD & GITHUB PERMANENT STORAGE ROUTES
// -------------------------------------------------------------

// Helper to commit an uploaded file to GitHub if configured in settings
async function tryGitHubSync(localFilePath: string, relativePath: string): Promise<{
  githubSaved: boolean;
  githubUrl?: string;
  cdnUrl?: string;
  message?: string;
}> {
  try {
    const settings = dbService.getSettings();
    const token = settings.githubToken || process.env.GITHUB_TOKEN;
    const repo = settings.githubRepo || process.env.GITHUB_REPO;
    const branch = settings.githubBranch || process.env.GITHUB_BRANCH || 'main';
    const folder = settings.githubFolder || 'uploads';

    if (!token || !repo) {
      return {
        githubSaved: false,
        message: 'GitHub storage not configured yet in Settings.'
      };
    }

    const res = await uploadFileToGitHub(localFilePath, relativePath, { token, repo, branch, folder });
    if (res.success) {
      return {
        githubSaved: true,
        githubUrl: res.rawUrl,
        cdnUrl: res.cdnUrl,
        message: res.message
      };
    } else {
      return {
        githubSaved: false,
        message: res.message
      };
    }
  } catch (err: any) {
    return {
      githubSaved: false,
      message: err.message || 'GitHub commit failed'
    };
  }
}

// Universal media upload for images (JPG, PNG, WebP, GIF, SVG) and videos (MP4, WebM, MOV)
router.post('/admin/upload/media', requireAdminAuth, (req: Request, res: Response) => {
  mediaUpload.single('file')(req, res, async (err) => {
    if (err) {
      res.status(400).json({ error: err.message || 'Media upload failed' });
      return;
    }

    if (!req.file) {
      res.status(400).json({ error: 'No media file provided' });
      return;
    }

    const rawCategory = (req.query.category as string) || (req.body?.category as string) || 'media';
    const cleanCategory = rawCategory.replace(/[^a-zA-Z0-9_-]/g, '') || 'media';
    const relativePath = `${cleanCategory}/${req.file.filename}`;
    const localUrl = `/uploads/${relativePath}`;

    const isVideo = /\.(mp4|webm|mov|mkv|avi)(\?.*)?$/i.test(req.file.filename) || req.file.mimetype.startsWith('video/');

    // Auto-commit to GitHub if configured
    const gh = await tryGitHubSync(req.file.path, relativePath);
    
    // Choose optimal delivery URL: jsDelivr CDN for images (fast caching), raw URL or local for video
    let finalUrl = localUrl;
    if (gh.githubSaved) {
      if (isVideo) {
        finalUrl = gh.githubUrl || localUrl;
      } else {
        finalUrl = gh.cdnUrl || gh.githubUrl || localUrl;
      }
    }

    res.json({
      success: true,
      fileUrl: finalUrl,
      localUrl,
      filename: req.file.filename,
      size: req.file.size,
      mimetype: req.file.mimetype,
      githubSaved: gh.githubSaved,
      githubUrl: gh.githubUrl,
      cdnUrl: gh.cdnUrl,
      message: gh.message || (gh.githubSaved ? 'File saved locally & permanently committed to GitHub!' : 'File saved locally to server.')
    });
  });
});

// Single bundle cover or video upload
router.post('/admin/upload/bundle-file', requireAdminAuth, (req: Request, res: Response) => {
  bundleUpload.single('file')(req, res, async (err) => {
    if (err) {
      res.status(400).json({ error: err.message || 'File upload error' });
      return;
    }

    if (!req.file) {
      res.status(400).json({ error: 'No file uploaded' });
      return;
    }

    const relativePath = `bundles/${req.file.filename}`;
    const localUrl = `/uploads/${relativePath}`;
    const isVideo = /\.(mp4|webm|mov|mkv|avi)(\?.*)?$/i.test(req.file.filename) || req.file.mimetype.startsWith('video/');

    const gh = await tryGitHubSync(req.file.path, relativePath);
    let finalUrl = localUrl;
    if (gh.githubSaved) {
      if (isVideo) {
        finalUrl = gh.githubUrl || localUrl;
      } else {
        finalUrl = gh.cdnUrl || gh.githubUrl || localUrl;
      }
    }

    res.json({
      success: true,
      fileUrl: finalUrl,
      localUrl,
      filename: req.file.filename,
      size: req.file.size,
      mimetype: req.file.mimetype,
      githubSaved: gh.githubSaved,
      githubUrl: gh.githubUrl,
      cdnUrl: gh.cdnUrl,
      message: gh.message
    });
  });
});

// -------------------------------------------------------------
// GITHUB STORAGE MANAGEMENT ROUTES
// -------------------------------------------------------------

// Test GitHub connectivity with token and repository
router.post('/admin/github/test-connection', requireAdminAuth, async (req: Request, res: Response) => {
  try {
    const { token, repo, branch } = req.body;
    const settings = dbService.getSettings();
    const providedToken = typeof token === 'string' && token.trim() !== '••••••••' ? token.trim() : '';
    const effectiveToken = (providedToken || settings.githubToken || process.env.GITHUB_TOKEN || '').trim();
    const effectiveRepo = (repo || settings.githubRepo || process.env.GITHUB_REPO || '').trim();
    const effectiveBranch = (branch || settings.githubBranch || process.env.GITHUB_BRANCH || 'main').trim();

    if (!effectiveToken || !effectiveRepo) {
      res.status(400).json({
        success: false,
        message: 'Both GitHub Token and Repository (owner/repo) are required to test connection.'
      });
      return;
    }

    const result = await testGitHubConnection({
      token: effectiveToken,
      repo: effectiveRepo,
      branch: effectiveBranch
    });

    res.json({
      ...result,
      connected: result.success,
      repo: effectiveRepo,
      branch: effectiveBranch
    });
  } catch (err: any) {
    res.status(500).json({ success: false, connected: false, message: 'Test connection failed: ' + err.message });
  }
});

// Batch sync all local uploads to GitHub repository
router.post('/admin/github/sync-all', requireAdminAuth, async (_req: Request, res: Response) => {
  try {
    const settings = dbService.getSettings();
    const token = settings.githubToken || process.env.GITHUB_TOKEN;
    const repo = settings.githubRepo || process.env.GITHUB_REPO;
    const branch = settings.githubBranch || process.env.GITHUB_BRANCH || 'main';
    const folder = settings.githubFolder || 'uploads';

    if (!token || !repo) {
      res.status(400).json({
        success: false,
        message: 'GitHub storage not configured. Please enter your GitHub Token and Repository first in Settings.'
      });
      return;
    }

    const result = await syncAllUploadsToGitHub(UPLOADS_DIR, {
      token,
      repo,
      branch,
      folder
    });

    res.json(result);
  } catch (err: any) {
    res.status(500).json({ success: false, message: 'Batch sync failed: ' + err.message });
  }
});

// Check current GitHub storage status
router.get('/admin/github/status', requireAdminAuth, async (_req: Request, res: Response) => {
  try {
    const settings = dbService.getSettings();
    const token = settings.githubToken || process.env.GITHUB_TOKEN;
    const repo = settings.githubRepo || process.env.GITHUB_REPO;
    const branch = settings.githubBranch || process.env.GITHUB_BRANCH || 'main';

    if (!token || !repo) {
      res.json({
        configured: false,
        message: 'GitHub storage is not configured yet. Add your repository in Settings to back up all media permanently.'
      });
      return;
    }

    const test = await testGitHubConnection({ token, repo, branch });
    res.json({
      configured: true,
      repo,
      branch,
      connected: test.success,
      message: test.message,
      isPrivate: test.isPrivate
    });
  } catch (err: any) {
    res.status(500).json({ configured: false, error: err.message });
  }
});

// List all uploaded media files with metadata and GitHub sync status
router.get('/admin/media/list', requireAdminAuth, (_req: Request, res: Response) => {
  try {
    const settings = dbService.getSettings();
    const token = settings.githubToken || process.env.GITHUB_TOKEN;
    const repo = settings.githubRepo || process.env.GITHUB_REPO;
    const branch = settings.githubBranch || process.env.GITHUB_BRANCH || 'main';
    const folder = (settings.githubFolder || 'uploads').replace(/^\/+|\/+$/g, '');
    const hasGitHub = Boolean(token && repo);

    function scanFiles(dir: string, category: string = ''): Array<{
      filename: string;
      category: string;
      relativePath: string;
      localUrl: string;
      permanentUrl: string;
      size: number;
      mtime: string;
      isVideo: boolean;
    }> {
      if (!fs.existsSync(dir)) return [];
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      let files: any[] = [];

      for (const entry of entries) {
        if (entry.name.startsWith('.')) continue;
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          files = files.concat(scanFiles(fullPath, entry.name));
        } else if (entry.isFile()) {
          const ext = path.extname(entry.name).toLowerCase();
          const isVideo = ['.mp4', '.webm', '.mov', '.mkv', '.avi'].includes(ext);
          const stat = fs.statSync(fullPath);
          const rel = (category ? `${category}/${entry.name}` : entry.name).replace(/\\/g, '/');
          const localUrl = `/uploads/${rel}`;
          
          let permanentUrl = localUrl;
          if (hasGitHub && repo) {
            const cleanRepo = repo.replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '');
            const encodedPath = `${folder}/${rel}`.split('/').filter(Boolean).map(seg => encodeURIComponent(seg)).join('/');
            if (isVideo) {
              permanentUrl = `https://raw.githubusercontent.com/${cleanRepo}/${branch}/${encodedPath}`;
            } else {
              permanentUrl = `https://cdn.jsdelivr.net/gh/${cleanRepo}@${branch}/${encodedPath}`;
            }
          }

          files.push({
            filename: entry.name,
            category: category || 'general',
            relativePath: rel,
            localUrl,
            permanentUrl,
            size: stat.size,
            mtime: stat.mtime.toISOString(),
            isVideo
          });
        }
      }
      return files;
    }

    const allFiles = scanFiles(UPLOADS_DIR);
    allFiles.sort((a, b) => new Date(b.mtime).getTime() - new Date(a.mtime).getTime());

    res.json({
      success: true,
      totalCount: allFiles.length,
      hasGitHub,
      githubRepo: repo,
      files: allFiles
    });
  } catch (err: any) {
    res.status(500).json({ success: false, error: err.message || 'Failed to list media' });
  }
});

// Batch upload up to 100 review screenshots
router.post('/admin/upload/reviews-batch', requireAdminAuth, (req: Request, res: Response) => {
  reviewUpload.array('screenshots', 100)(req, res, (err) => {
    if (err) {
      res.status(400).json({ error: err.message || 'Batch screenshot upload error' });
      return;
    }

    const files = req.files as Express.Multer.File[] | undefined;
    if (!files || files.length === 0) {
      res.status(400).json({ error: 'No screenshots uploaded' });
      return;
    }

    try {
      const { createEntries, defaultNote } = req.body;
      const uploadedFiles = files.map(file => ({
        url: `/uploads/reviews/${file.filename}`,
        originalName: file.originalname,
        size: file.size
      }));

      // If user requested automatic review records creation
      if (createEntries === 'true' || createEntries === true) {
        const currentCount = dbService.getReviews(true).length;
        const newReviews = uploadedFiles.map((f, idx) => ({
          imageUrl: f.url,
          title: `Verified Customer Review #${currentCount + idx + 1}`,
          customerHandle: `@buyer_${Math.floor(1000 + Math.random() * 9000)}`,
          rating: 5,
          note: defaultNote || 'Verified purchase screenshot and feedback.',
          hidden: false,
          order: currentCount + idx + 1
        }));

        const created = dbService.createBatchReviews(newReviews);
        res.json({
          success: true,
          count: created.length,
          reviews: created,
          files: uploadedFiles
        });
        return;
      }

      res.json({
        success: true,
        count: uploadedFiles.length,
        files: uploadedFiles
      });
    } catch (e: any) {
      res.status(500).json({ error: 'Failed to process batch review upload: ' + e.message });
    }
  });
});

// Database Status & Cloud Firestore Sync
router.get('/admin/database-status', requireAdminAuth, (_req: Request, res: Response) => {
  try {
    const status = dbService.getDatabaseStatus();
    res.json(status);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to retrieve database status' });
  }
});

router.post('/admin/database-sync', requireAdminAuth, async (_req: Request, res: Response) => {
  try {
    let status = dbService.getDatabaseStatus();
    if (!status.firebaseConnected) {
      await dbService.initFirebase();
      status = dbService.getDatabaseStatus();
    } else {
      await dbService.syncWithFirestore();
      status = dbService.getDatabaseStatus();
    }

    if (!status.firebaseConnected) {
      res.json({
        success: false,
        message: 'Firebase Firestore is not configured in this environment. Operating on local storage cache.',
        status
      });
      return;
    }

    res.json({ success: true, message: 'Synchronized with Firebase Firestore', status });
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to sync with cloud database: ' + err.message });
  }
});

// Digital Keys & Codes CRUD
router.get('/admin/keys', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const bundleId = req.query.bundleId ? String(req.query.bundleId) : undefined;
    const keys = dbService.getKeys(bundleId);
    res.json(keys);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve keys' });
  }
});

router.post('/admin/keys', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { bundleId, bundleTitle, code, status, notes } = req.body;
    if (!bundleId || !code) {
      res.status(400).json({ error: 'bundleId and code are required' });
      return;
    }

    const created = dbService.createKey({
      bundleId: String(bundleId).trim(),
      bundleTitle: bundleTitle ? String(bundleTitle).trim() : undefined,
      code: String(code).trim().toUpperCase(),
      status: (status === 'used' || status === 'inactive') ? status : 'active',
      notes: notes ? String(notes).trim() : undefined
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create game key' });
  }
});

router.post('/admin/keys/batch-generate', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { bundleId, bundleTitle, count, prefix } = req.body;
    if (!bundleId) {
      res.status(400).json({ error: 'bundleId is required' });
      return;
    }

    const numCount = Math.min(Math.max(Number(count) || 5, 1), 50);
    const generated = dbService.generateBatchKeys(
      String(bundleId).trim(),
      bundleTitle ? String(bundleTitle).trim() : 'Vault Bundle',
      numCount,
      prefix ? String(prefix).trim().toUpperCase() : 'VAULT'
    );

    res.status(201).json({ success: true, count: generated.length, keys: generated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to batch generate keys' });
  }
});

router.put('/admin/keys/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isSafeId(id)) {
      res.status(400).json({ error: 'Invalid key identifier' });
      return;
    }
    const body = req.body || {};
    const updates: Record<string, any> = {};
    if (body.bundleId !== undefined) updates.bundleId = String(body.bundleId).trim();
    if (body.bundleTitle !== undefined) updates.bundleTitle = String(body.bundleTitle).trim();
    if (body.code !== undefined) updates.code = String(body.code).trim().toUpperCase();
    if (body.status === 'active' || body.status === 'used' || body.status === 'inactive') {
      updates.status = body.status;
    }
    if (body.usedBy !== undefined) updates.usedBy = String(body.usedBy).trim();
    if (body.usedAt !== undefined) updates.usedAt = String(body.usedAt).trim();
    if (body.notes !== undefined) updates.notes = String(body.notes).trim();

    const updated = dbService.updateKey(id, updates);
    if (!updated) {
      res.status(404).json({ error: 'Key not found' });
      return;
    }
    res.json(updated);
  } catch {
    res.status(500).json({ error: 'Failed to update key' });
  }
});

router.delete('/admin/keys/:id', requireAdminAuth, (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!isSafeId(id)) {
      res.status(400).json({ error: 'Invalid key identifier' });
      return;
    }
    const deleted = dbService.deleteKey(id);
    if (!deleted) {
      res.status(404).json({ error: 'Key not found' });
      return;
    }
    res.json({ success: true, message: 'Key deleted successfully' });
  } catch {
    res.status(500).json({ error: 'Failed to delete key' });
  }
});

export default router;
