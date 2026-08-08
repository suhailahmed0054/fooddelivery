import { timingSafeEqual } from 'crypto';
import type { RequestHandler } from 'express';

const WINDOW_MS = 15 * 60 * 1_000;
const MAX_FAILURES = 10;
const failures = new Map<string, number[]>();

const matches = (actual: string, expected: string) => {
  const left = Buffer.from(actual);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
};

export const requireAdmin: RequestHandler = (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');

  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) {
    return res.status(503).json({ message: 'Admin access is not configured.' });
  }

  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || 'unknown';
  const recent = (failures.get(key) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_FAILURES) {
    return res.status(429).json({ message: 'Too many sign-in attempts. Please try again later.' });
  }

  const authorization = req.get('authorization');
  const [scheme, encoded = ''] = authorization?.split(' ') || [];
  const [providedUsername = '', ...passwordParts] = Buffer.from(encoded, 'base64').toString('utf8').split(':');
  const authenticated = scheme?.toLowerCase() === 'basic'
    && matches(providedUsername, username)
    && matches(passwordParts.join(':'), password);

  if (!authenticated) {
    failures.set(key, [...recent, now]);
    res.setHeader('WWW-Authenticate', 'Basic realm="Central Properties Admin"');
    return res.status(401).json({ message: 'Invalid admin credentials.' });
  }

  failures.delete(key);
  return next();
};
