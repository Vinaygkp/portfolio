import { Redis } from '@upstash/redis';
import crypto from 'node:crypto';

export const KEYS = {
  TOTAL_VIEWS: 'portfolio:views',
  UNIQUE_SET: 'portfolio:unique_visitors',
  SESSION_SET: 'portfolio:sessions',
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
  rateLimit: (ipHash) => `portfolio:rl:${ipHash}`,
};

export function getRedisInstance() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  return new Redis({ url, token });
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
  if (/edg\//i.test(s)) browser = 'Edge';
  else if (/opr\/|opera/i.test(s)) browser = 'Opera';
  else if (/chrome|crios/i.test(s) && !/edg\//i.test(s)) browser = 'Chrome';
  else if (/firefox|fxios/i.test(s)) browser = 'Firefox';
  else if (/safari/i.test(s) && !/chrome|crios/i.test(s)) browser = 'Safari';

  let os = 'Other';
  if (/windows/i.test(s)) os = 'Windows';
  else if (/iphone|ipad|ipod/i.test(s)) os = 'iOS';
  else if (/android/i.test(s)) os = 'Android';
  else if (/mac os x|macintosh/i.test(s)) os = 'macOS';
  else if (/linux/i.test(s)) os = 'Linux';

  return { device, browser, os };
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
