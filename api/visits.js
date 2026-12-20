import {
  KEYS,
  createResponder,
  getHeader,
  getIstDateString,
  getRedisInstance,
  hashIpForRateLimit,
  parseReferrerHost,
  parseUserAgent,
  readJsonBody,
  safeDecodeHeader,
  sanitizePath,
} from './_lib/redis.js';

const RATE_LIMIT_WINDOW_SEC = 60;
const RATE_LIMIT_MAX_POSTS = 30;

async function getCurrentViewsCount(redis) {
  let count = await redis.get(KEYS.TOTAL_VIEWS);
  if (count === null) {
    const legacyCount = await redis.get('portfolio:total_visitors');
    if (legacyCount !== null) {
      await redis.set(KEYS.TOTAL_VIEWS, legacyCount);
      count = legacyCount;
    } else {
      const setCard = await redis.scard(KEYS.UNIQUE_SET);
      count = setCard || 0;
      await redis.set(KEYS.TOTAL_VIEWS, count);
    }
  }
  return Number(count);
}

async function getUniqueVisitorsCount(redis) {
  const count = await redis.scard(KEYS.UNIQUE_SET);
  return Number(count || 0);
}

function isBotRequest(userAgent) {
  if (!userAgent || typeof userAgent !== 'string') return false;
  return /bot|crawler|spider|slurp|lighthouse|headless|curl|wget|python|postman|pingdom/i.test(userAgent);
}

function isValidClientId(id) {
  return typeof id === 'string' && /^[a-zA-Z0-9_-]{8,128}$/.test(id);
}

async function isRateLimited(redis, ipHash) {
  const key = KEYS.rateLimit(ipHash);
  const hits = await redis.incr(key);
  if (hits === 1) {
    await redis.expire(key, RATE_LIMIT_WINDOW_SEC);
  }
  return hits > RATE_LIMIT_MAX_POSTS;
}

export default async function handler(req, res) {
  const { isEdge, respond, handleOptions } = createResponder(req, res, { allowCors: true });
  const method = req.method || 'GET';

  if (method === 'OPTIONS') return handleOptions();

  const redis = getRedisInstance();
  if (!redis) {
    return respond(200, {
      success: false,
      configured: false,
      message: 'Upstash Redis environment variables are not configured.',
      totalVisits: null,
      uniqueVisitors: null,
    });
  }

  try {
    const userAgent = getHeader(req, isEdge, 'user-agent');

    if (method === 'POST') {
      const ipHash = hashIpForRateLimit(req, isEdge);
      if (await isRateLimited(redis, ipHash)) {
        return respond(429, {
          success: false,
          configured: true,
          error: 'Too many requests. Please try again shortly.',
          totalVisits: null,
        });
      }

      if (isBotRequest(userAgent)) {
        const totalVisits = await getCurrentViewsCount(redis);
        return respond(200, {
          success: true,
          configured: true,
          totalVisits,
        });
      }

      const body = await readJsonBody(req, isEdge);
      const visitorId = body?.visitorId;
      const sessionId = body?.sessionId;

      if (isValidClientId(visitorId)) {
        await redis.sadd(KEYS.UNIQUE_SET, visitorId);
      }

      let totalVisits;
      if (isValidClientId(sessionId)) {
        const isNewSession = await redis.sadd(KEYS.SESSION_SET, sessionId);
        const today = getIstDateString();

        if (isValidClientId(visitorId)) {
          await redis.sadd(KEYS.dailyUnique(today), visitorId);
        }

        if (isNewSession === 1) {
          await getCurrentViewsCount(redis);
          totalVisits = Number(await redis.incr(KEYS.TOTAL_VIEWS));

          const { device, browser, os } = parseUserAgent(userAgent);
          const country = safeDecodeHeader(getHeader(req, isEdge, 'x-vercel-ip-country')) || 'Unknown';
          const cityRaw = safeDecodeHeader(getHeader(req, isEdge, 'x-vercel-ip-city'));
          const city = cityRaw ? `${cityRaw}, ${country}` : country === 'Unknown' ? 'Unknown' : country;
          const referrer = parseReferrerHost(body?.referrer);
          const path = sanitizePath(body?.path);

          const eventPayload = JSON.stringify({
            ts: new Date().toISOString(),
            date: today,
            vid: isValidClientId(visitorId) ? visitorId.slice(0, 12) : 'anonymous',
            device,
            browser,
            os,
            country,
            city,
            referrer,
            path,
          });

          await Promise.all([
            redis.incr(KEYS.dailyViews(today)),
            redis.hincrby(KEYS.COUNTRIES, country, 1),
            redis.hincrby(KEYS.CITIES, city, 1),
            redis.hincrby(KEYS.BROWSERS, browser, 1),
            redis.hincrby(KEYS.OS, os, 1),
            redis.hincrby(KEYS.DEVICES, device, 1),
            redis.hincrby(KEYS.REFERRERS, referrer, 1),
            redis.hincrby(KEYS.PAGES, path, 1),
            redis.lpush(KEYS.EVENTS_LIST, eventPayload),
          ]);
          await redis.ltrim(KEYS.EVENTS_LIST, 0, 199);
        } else {
          totalVisits = await getCurrentViewsCount(redis);
        }
      } else {
        totalVisits = await getCurrentViewsCount(redis);
      }

      return respond(200, {
        success: true,
        configured: true,
        totalVisits,
      });
    }

    if (method === 'GET') {
      const totalVisits = await getCurrentViewsCount(redis);
      return respond(200, {
        success: true,
        configured: true,
        totalVisits,
      });
    }

    return respond(405, {
      success: false,
      error: 'Method not allowed',
    });
  } catch (error) {
    console.error('Visitor counter API error:', error);
    return respond(500, {
      success: false,
      configured: true,
      error: 'Failed to process visitor count',
      totalVisits: null,
      uniqueVisitors: null,
    });
  }
}
