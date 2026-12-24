import { Redis } from '@upstash/redis';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export const KEYS = {
  TOTAL_VIEWS: 'portfolio:views',
  PAGE_VIEWS: 'portfolio:page_views',
  UNIQUE_SET: 'portfolio:unique_visitors',
  SESSION_SET: 'portfolio:sessions',
  SESSIONS_HASH: 'portfolio:sessions_history',
  VISITORS_HASH: 'portfolio:visitors',
  ACTIVE_ZSET: 'portfolio:active_visitors',
  EVENTS_LIST: 'portfolio:events',
  COUNTRIES: 'portfolio:stats:countries',
  CITIES: 'portfolio:stats:cities',
  BROWSERS: 'portfolio:stats:browsers',
  OS: 'portfolio:stats:os',
  DEVICES: 'portfolio:stats:devices',
  REFERRERS: 'portfolio:stats:referrers',
  PAGES: 'portfolio:stats:pages',
  dailyViews: (date) => `portfolio:daily:views:${date}`,
  dailyUnique: (date) => `portfolio:daily:unique:${date}`,
  dailySessions: (date) => `portfolio:daily:sessions:${date}`,
  rateLimit: (ipHash) => `portfolio:rl:${ipHash}`,
};

const ARCHIVE_FILE = path.resolve(process.cwd(), 'data', 'visit-history.jsonl');

export function appendSessionArchive(record) {
  try {
    fs.mkdirSync(path.dirname(ARCHIVE_FILE), { recursive: true });
    fs.appendFileSync(ARCHIVE_FILE, JSON.stringify(record) + '\n', 'utf8');
  } catch {
    // Gracefully skip on read-only serverless filesystems (e.g. Vercel)
  }
}

export function readSessionArchive() {
  try {
    if (!fs.existsSync(ARCHIVE_FILE)) return [];
    const lines = fs.readFileSync(ARCHIVE_FILE, 'utf8').split(/\r?\n/).filter(Boolean);
    return lines
      .map((line) => {
        try {
          return JSON.parse(line);
        } catch {
          return null;
        }
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

export function getRedisInstance() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || '').trim().replace(/^['"]|['"]$/g, '');
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || '').trim().replace(/^['"]|['"]$/g, '');
  if (!url || !token) return null;
  try {
    return new Redis({ url, token });
  } catch {
    return null;
  }
}

export function getCorsHeaders(allowCors = false, extra = {}) {
  const base = {
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0',
    ...extra,
  };
  if (allowCors) {
    return {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      ...base,
    };
  }
  return base;
}

export function createResponder(req, res, { allowCors = false } = {}) {
  const isEdge = !res || typeof res.status !== 'function';
  const headers = getCorsHeaders(allowCors);

  const respond = (status, data, extraHeaders = {}) => {
    if (isEdge) {
      return new Response(JSON.stringify(data), {
        status,
        headers: { ...headers, 'Content-Type': 'application/json', ...extraHeaders },
      });
    }
    Object.entries({ ...headers, ...extraHeaders }).forEach(([k, v]) => res.setHeader(k, v));
    return res.status(status).json(data);
  };

  const handleOptions = () => {
    if (isEdge) return new Response(null, { status: 200, headers });
    Object.entries(headers).forEach(([k, v]) => res.setHeader(k, v));
    return res.status(200).end();
  };

  return { isEdge, respond, handleOptions };
}

export async function readJsonBody(req, isEdge) {
  if (isEdge && typeof req.json === 'function') {
    try {
      return await req.json();
    } catch {
      return {};
    }
  }
  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  return body && typeof body === 'object' ? body : {};
}

export function getHeader(req, isEdge, name) {
  if (isEdge) return req.headers.get(name) || '';
  return req.headers?.[name.toLowerCase()] || '';
}

export function hashIpForRateLimit(req, isEdge) {
  const raw =
    getHeader(req, isEdge, 'x-forwarded-for') ||
    getHeader(req, isEdge, 'x-real-ip') ||
    req.socket?.remoteAddress ||
    'unknown';
  const ip = String(raw).split(',')[0].trim() || 'unknown';
  return crypto.createHash('sha256').update(ip).digest('hex').slice(0, 16);
}

export function getIstDateString(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

export function getLastNDates(days, endDate = new Date()) {
  const list = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(endDate.getTime() - i * 86400000);
    list.push(getIstDateString(d));
  }
  return list;
}

export function parseUserAgent(ua = '') {
  const s = String(ua);
  let device = 'Desktop';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(s)) {
    device = 'Tablet';
  } else if (/mobile|iphone|ipod|android.*mobile|blackberry|iemobile|opera mini/i.test(s)) {
    device = 'Mobile';
  }

  let browser = 'Other';
  let browserVersion = '';
  const matchVer = (re) => {
    const m = s.match(re);
    return m && m[1] ? m[1].split('.')[0] : '';
  };
  if (/edg\//i.test(s)) {
    browser = 'Edge';
    browserVersion = matchVer(/edg\/([\d.]+)/i);
  } else if (/opr\/|opera/i.test(s)) {
    browser = 'Opera';
    browserVersion = matchVer(/(?:opr|opera)\/([\d.]+)/i);
  } else if (/chrome|crios/i.test(s) && !/edg\//i.test(s)) {
    browser = 'Chrome';
    browserVersion = matchVer(/(?:chrome|crios)\/([\d.]+)/i);
  } else if (/firefox|fxios/i.test(s)) {
    browser = 'Firefox';
    browserVersion = matchVer(/(?:firefox|fxios)\/([\d.]+)/i);
  } else if (/safari/i.test(s) && !/chrome|crios/i.test(s)) {
    browser = 'Safari';
    browserVersion = matchVer(/version\/([\d.]+)/i);
  }

  let os = 'Other';
  let osVersion = '';
  if (/windows nt 10\.0/i.test(s)) { os = 'Windows'; osVersion = '10/11'; }
  else if (/windows nt 6\.3/i.test(s)) { os = 'Windows'; osVersion = '8.1'; }
  else if (/windows nt 6\.1/i.test(s)) { os = 'Windows'; osVersion = '7'; }
  else if (/windows/i.test(s)) { os = 'Windows'; }
  else if (/iphone|ipad|ipod/i.test(s)) {
    os = 'iOS';
    const m = s.match(/os (\d+[_\d]*)/i);
    if (m) osVersion = m[1].replace(/_/g, '.');
  } else if (/android/i.test(s)) {
    os = 'Android';
    const m = s.match(/android ([\d.]+)/i);
    if (m) osVersion = m[1];
  } else if (/mac os x/i.test(s)) {
    os = 'macOS';
    const m = s.match(/mac os x (\d+[_\d]*)/i);
    if (m) osVersion = m[1].replace(/_/g, '.');
  } else if (/macintosh/i.test(s)) {
    os = 'macOS';
  } else if (/linux/i.test(s)) {
    os = 'Linux';
  }

  let deviceModel = 'Unknown';
  if (/iphone/i.test(s)) deviceModel = 'iPhone';
  else if (/ipad/i.test(s)) deviceModel = 'iPad';
  else if (/pixel\s+[a-z0-9\s]+/i.test(s)) {
    const m = s.match(/(pixel\s+[a-z0-9]+(?:\s+pro|\s+a)?)/i);
    if (m) deviceModel = m[1].trim();
  } else if (/sm-[a-z0-9]+/i.test(s)) {
    const m = s.match(/(sm-[a-z0-9]+)/i);
    if (m) deviceModel = `Samsung ${m[1].toUpperCase()}`;
  } else if (device === 'Desktop') {
    deviceModel = 'Desktop / PC';
  }

  const osFull = osVersion ? `${os} ${osVersion}` : os;
  const browserFull = browserVersion ? `${browser} ${browserVersion}` : browser;
  return { device, deviceModel, browser, browserVersion, browserFull, os, osVersion, osFull };
}

export function classifyTrafficSource(referrer = '') {
  const domain = parseReferrerHost(referrer);
  if (domain === 'Direct') return { source: 'Direct', domain: 'Direct' };
  const d = domain.toLowerCase();
  if (d.includes('github.com')) return { source: 'GitHub', domain };
  if (d.includes('linkedin.com') || d === 'lnkd.in') return { source: 'LinkedIn', domain };
  if (d.includes('instagram.com')) return { source: 'Instagram', domain };
  if (d === 'google.com' || d.startsWith('google.') || d.includes('.google.')) return { source: 'Google', domain };
  return { source: 'Other', domain };
}

export function sanitizeScreen(screen = '') {
  if (!screen || typeof screen !== 'string') return 'Unknown';
  const cleaned = screen.trim();
  return /^\d{3,4}x\d{3,4}$/.test(cleaned) ? cleaned : 'Unknown';
}

export function parseReferrerHost(referrer = '') {
  if (!referrer || typeof referrer !== 'string') return 'Direct';
  try {
    const url = new URL(referrer);
    const host = url.hostname.replace(/^www\./i, '');
    return host || 'Direct';
  } catch {
    return 'Direct';
  }
}

export function sanitizePath(path = '/') {
  if (!path || typeof path !== 'string') return '/';
  const cleaned = path.trim().slice(0, 80);
  if (!cleaned.startsWith('/')) return '/';
  return cleaned;
}

export function safeDecodeHeader(val = '') {
  if (!val || typeof val !== 'string') return '';
  try {
    return decodeURIComponent(val).trim().slice(0, 64);
  } catch {
    return val.trim().slice(0, 64);
  }
}
