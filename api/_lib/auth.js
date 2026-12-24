import crypto from 'node:crypto';
import { getHeader } from './redis.js';

export const ADMIN_COOKIE_NAME = 'portfolio_admin_session';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
}

function getSessionSecret() {
  if (process.env.ADMIN_SESSION_SECRET && process.env.ADMIN_SESSION_SECRET.trim().length >= 16) {
    return process.env.ADMIN_SESSION_SECRET.trim();
  }
  const pwd = process.env.ADMIN_PASSWORD || '';
  return crypto.createHmac('sha256', 'portfolio-admin-session-v1').update(pwd).digest('hex');
}

export function verifyAdminPassword(candidate) {
  if (!isAdminConfigured() || typeof candidate !== 'string') return false;
  const expected = process.env.ADMIN_PASSWORD;
  const a = crypto.createHash('sha256').update(candidate).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export function verifyAdminUsername(candidate) {
  if (typeof candidate !== 'string') return false;
  const expectedUser = (process.env.ADMIN_USERNAME || 'vinay').trim().toLowerCase();
  const normalized = candidate.trim().toLowerCase();
  const a = crypto.createHash('sha256').update(normalized).digest();
  const b = crypto.createHash('sha256').update(expectedUser).digest();
  return crypto.timingSafeEqual(a, b);
}

export function verifyAdminCredentials(username, password) {
  return verifyAdminUsername(username) && verifyAdminPassword(password);
}

export function createSessionToken() {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      iat: Date.now(),
      exp: Date.now() + SESSION_TTL_MS,
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!isAdminConfigured() || !token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return decoded?.role === 'admin' && typeof decoded?.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

export function getCookieValue(req, isEdge, name) {
  const cookieHeader = getHeader(req, isEdge, 'cookie');
  if (!cookieHeader) return null;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function isAuthenticatedRequest(req, isEdge) {
  const token = getCookieValue(req, isEdge, ADMIN_COOKIE_NAME);
  return verifySessionToken(token);
}

export function buildSessionCookie(token, maxAgeSeconds = 86400) {
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const parts = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (isProd) parts.push('Secure');
  return parts.join('; ');
}
