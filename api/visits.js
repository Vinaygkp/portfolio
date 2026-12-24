import {
  KEYS,
  appendSessionArchive,
  classifyTrafficSource,
  createResponder,
  getHeader,
  getIstDateString,
  getRedisInstance,
  hashIpForRateLimit,
  parseUserAgent,
  readJsonBody,
  safeDecodeHeader,
  sanitizePath,
  sanitizeScreen,
} from './_lib/redis.js';

const RATE_LIMIT_WINDOW_SEC = 60;
const RATE_LIMIT_MAX_POSTS = 60;

async function getTotalVisitsCount(redis) {
  let count = await redis.get(KEYS.TOTAL_VIEWS);
  if (count === null) {
    const legacy = await redis.get('portfolio:total_visitors');
    const fallback = legacy !== null ? Number(legacy) : Number((await redis.scard(KEYS.SESSION_SET)) || (await redis.scard(KEYS.UNIQUE_SET)) || 0);
    await redis.set(KEYS.TOTAL_VIEWS, fallback);
    count = fallback;
  }
  return Number(count || 0);
}

async function getUniqueVisitorsCount(redis) {
  const count = await redis.scard(KEYS.UNIQUE_SET);
  return Number(count || 0);
}

function isBotOrInternalRequest(req, isEdge, userAgent) {
  if (!userAgent || typeof userAgent !== 'string') return true;
  if (/bot|crawler|spider|slurp|lighthouse|headless|curl|wget|python|postman|pingdom|uptime|healthcheck|monitor/i.test(userAgent)) {
    return true;
  }
  const purpose = `${getHeader(req, isEdge, 'purpose')} ${getHeader(req, isEdge, 'sec-purpose')}`.toLowerCase();
  if (purpose.includes('prefetch') || purpose.includes('prerender')) {
    return true;
  }
  return false;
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
          uniqueVisitors: null,
        });
      }

      if (isBotOrInternalRequest(req, isEdge, userAgent)) {
        const [totalVisits, uniqueVisitors] = await Promise.all([
          getTotalVisitsCount(redis),
          getUniqueVisitorsCount(redis),
        ]);
        return respond(200, {
          success: true,
          configured: true,
          totalVisits,
          uniqueVisitors,
          counted: false,
        });
      }

      const body = await readJsonBody(req, isEdge);
      const visitorId = body?.visitorId;
      const sessionId = body?.sessionId;
      const path = sanitizePath(body?.path);

      if (path === '/admin' || path.startsWith('/admin/')) {
        const [totalVisits, uniqueVisitors] = await Promise.all([
          getTotalVisitsCount(redis),
          getUniqueVisitorsCount(redis),
        ]);
        return respond(200, {
          success: true,
          configured: true,
          totalVisits,
          uniqueVisitors,
          counted: false,
        });
      }

      if (!isValidClientId(visitorId)) {
        return respond(400, {
          success: false,
          configured: true,
          error: 'Valid visitorId is required.',
          totalVisits: null,
          uniqueVisitors: null,
        });
      }

      const nowIso = new Date().toISOString();
      const nowMs = Date.now();
      const isHeartbeat = body?.heartbeat === true;
      const pageViewOnly = body?.pageViewOnly === true;

      // Heartbeat: update active presence & session duration only
      if (isHeartbeat) {
        await Promise.all([
          redis.zadd(KEYS.ACTIVE_ZSET, { score: nowMs, member: visitorId }),
          redis.zremrangebyscore(KEYS.ACTIVE_ZSET, 0, nowMs - 15 * 60 * 1000),
        ]);
        const sessionStartMs = Number(body?.sessionStartMs || 0);
        const durSec =
          sessionStartMs > 0 && sessionStartMs <= nowMs
            ? Math.min(7200, Math.round((nowMs - sessionStartMs) / 1000))
            : 0;

        if (isValidClientId(sessionId)) {
          const rawSes = await redis.hget(KEYS.SESSIONS_HASH, sessionId);
          if (rawSes) {
            try {
              const ses = typeof rawSes === 'string' ? JSON.parse(rawSes) : rawSes;
              ses.lastActivity = nowIso;
              ses.sessionDurationSec = Math.max(durSec, Number(ses.sessionDurationSec || 0));
              await redis.hset(KEYS.SESSIONS_HASH, { [sessionId]: JSON.stringify(ses) });
            } catch {}
          }
        }
        const rawVis = await redis.hget(KEYS.VISITORS_HASH, visitorId);
        if (rawVis) {
          try {
            const prof = typeof rawVis === 'string' ? JSON.parse(rawVis) : rawVis;
            prof.lastVisit = nowIso;
            prof.sessionDurationSec = Math.max(durSec, Number(prof.sessionDurationSec || 0));
            await redis.hset(KEYS.VISITORS_HASH, { [visitorId]: JSON.stringify(prof) });
          } catch {}
        }

        const [totalVisits, uniqueVisitors] = await Promise.all([
          getTotalVisitsCount(redis),
          getUniqueVisitorsCount(redis),
        ]);
        return respond(200, { success: true, configured: true, totalVisits, uniqueVisitors, counted: false });
      }

      // Section navigation within active session: record page view without creating a new session
      if (pageViewOnly) {
        const today = getIstDateString();
        await Promise.all([
          redis.incr(KEYS.PAGE_VIEWS),
          redis.incr(KEYS.dailyViews(today)),
          redis.hincrby(KEYS.PAGES, path, 1),
          redis.zadd(KEYS.ACTIVE_ZSET, { score: nowMs, member: visitorId }),
        ]);

        if (isValidClientId(sessionId)) {
          const rawSes = await redis.hget(KEYS.SESSIONS_HASH, sessionId);
          if (rawSes) {
            try {
              const ses = typeof rawSes === 'string' ? JSON.parse(rawSes) : rawSes;
              const pages = Array.isArray(ses.pagesVisited) ? ses.pagesVisited : [];
              if (!pages.includes(path)) pages.push(path);
              ses.pagesVisited = pages.slice(-30);
              ses.lastActivity = nowIso;
              await redis.hset(KEYS.SESSIONS_HASH, { [sessionId]: JSON.stringify(ses) });
            } catch {}
          }
        }

        const [totalVisits, uniqueVisitors] = await Promise.all([
          getTotalVisitsCount(redis),
          getUniqueVisitorsCount(redis),
        ]);
        return respond(200, { success: true, configured: true, totalVisits, uniqueVisitors, counted: false });
      }

      if (!isValidClientId(sessionId)) {
        return respond(400, {
          success: false,
          configured: true,
          error: 'Valid sessionId is required.',
          totalVisits: null,
          uniqueVisitors: null,
        });
      }

      // Atomic checks:
      // 1) SADD UNIQUE_SET -> 1 only on first-ever visit for this anonymous visitorId
      // 2) SADD SESSION_SET -> 1 on every genuine new browser session (or after 30m inactivity)
      const [isNewVisitor, isNewSession] = await Promise.all([
        redis.sadd(KEYS.UNIQUE_SET, visitorId),
        redis.sadd(KEYS.SESSION_SET, sessionId),
      ]);

      const today = getIstDateString();
      await Promise.all([
        redis.sadd(KEYS.dailyUnique(today), visitorId),
        redis.zadd(KEYS.ACTIVE_ZSET, { score: nowMs, member: visitorId }),
        redis.zremrangebyscore(KEYS.ACTIVE_ZSET, 0, nowMs - 15 * 60 * 1000),
      ]);

      const uniqueVisitors = await getUniqueVisitorsCount(redis);
      let totalVisits = await getTotalVisitsCount(redis);

      // Refresh within active session -> do NOT increment Total Visits or create another visit
      if (isNewSession === 0) {
        return respond(200, {
          success: true,
          configured: true,
          totalVisits,
          uniqueVisitors,
          counted: false,
          newVisitor: isNewVisitor === 1,
        });
      }

      // Genuine new session -> atomically increment Total Visits
      totalVisits = Number(await redis.incr(KEYS.TOTAL_VIEWS));

      const { device, deviceModel, browser, browserFull, os, osFull } = parseUserAgent(userAgent);
      const country = safeDecodeHeader(getHeader(req, isEdge, 'x-vercel-ip-country')) || 'Unknown';
      const state = safeDecodeHeader(getHeader(req, isEdge, 'x-vercel-ip-country-region')) || 'Unknown';
      const city = safeDecodeHeader(getHeader(req, isEdge, 'x-vercel-ip-city')) || 'Unknown';
      const { source, domain: referrerDomain } = classifyTrafficSource(body?.referrer);
      const screen = sanitizeScreen(body?.screen);
      const visitType = isNewVisitor === 1 ? 'New' : 'Returning';

      let existingProfile = null;
      try {
        const raw = await redis.hget(KEYS.VISITORS_HASH, visitorId);
        if (raw) existingProfile = typeof raw === 'string' ? JSON.parse(raw) : raw;
      } catch {}

      const prevPages = Array.isArray(existingProfile?.pagesVisited) ? existingProfile.pagesVisited : [];
      const pagesVisited = prevPages.includes(path) ? prevPages : [...prevPages, path].slice(-30);
      const visitCount = Number(existingProfile?.visitCount || 0) + 1;
      const pageViews = Number(existingProfile?.pageViews || 0) + 1;
      const firstVisit = existingProfile?.firstVisit || nowIso;
      const landingPage = path;
      const prevHistory = Array.isArray(existingProfile?.history) ? existingProfile.history : [];
      const historyEntry = { ts: nowIso, date: today, sessionId, path, referrer: source, referrerDomain, visitType };
      const history = [historyEntry, ...prevHistory].slice(0, 100);

      const updatedProfile = {
        vid: visitorId,
        firstVisit,
        lastVisit: nowIso,
        visitCount,
        sessionsCount: visitCount,
        pageViews,
        sessionDurationSec: Number(existingProfile?.sessionDurationSec || 0),
        visitType,
        device,
        deviceModel,
        os: osFull,
        osName: os,
        browser: browserFull,
        browserName: browser,
        screen: screen !== 'Unknown' ? screen : (existingProfile?.screen || 'Unknown'),
        country: country !== 'Unknown' ? country : (existingProfile?.country || 'Unknown'),
        state: state !== 'Unknown' ? state : (existingProfile?.state || 'Unknown'),
        city: city !== 'Unknown' ? city : (existingProfile?.city || 'Unknown'),
        source: existingProfile?.source || source,
        referrerDomain: existingProfile?.referrerDomain || referrerDomain,
        landingPage: existingProfile?.landingPage || landingPage,
        pagesVisited,
        history,
      };

      const sessionRecord = {
        sessionId,
        ts: nowIso,
        date: today,
        vid: visitorId,
        device,
        deviceModel,
        os: osFull,
        osName: os,
        browser: browserFull,
        browserName: browser,
        screen: updatedProfile.screen,
        country: updatedProfile.country,
        state: updatedProfile.state,
        city: updatedProfile.city,
        referrer: source,
        referrerDomain,
        landingPage,
        pagesVisited: [path],
        visitType,
        visitCount,
        sessionDurationSec: 0,
        lastActivity: nowIso,
        path,
      };

      await redis.setnx(KEYS.PAGE_VIEWS, Math.max(totalVisits - 1, 0));

      const cityLabel = updatedProfile.city !== 'Unknown'
        ? `${updatedProfile.city}, ${updatedProfile.country}`
        : updatedProfile.country;

      const ops = [
        redis.hset(KEYS.VISITORS_HASH, { [visitorId]: JSON.stringify(updatedProfile) }),
        redis.hset(KEYS.SESSIONS_HASH, { [sessionId]: JSON.stringify(sessionRecord) }),
        redis.lpush(KEYS.EVENTS_LIST, JSON.stringify(sessionRecord)),
        redis.incr(KEYS.PAGE_VIEWS),
        redis.incr(KEYS.dailyViews(today)),
        redis.incr(KEYS.dailySessions(today)),
        redis.hincrby(KEYS.PAGES, path, 1),
        redis.hincrby(KEYS.REFERRERS, source, 1),
      ];

      if (isNewVisitor === 1) {
        ops.push(
          redis.hincrby(KEYS.COUNTRIES, updatedProfile.country, 1),
          redis.hincrby(KEYS.CITIES, cityLabel, 1),
          redis.hincrby(KEYS.BROWSERS, browser, 1),
          redis.hincrby(KEYS.OS, os, 1),
          redis.hincrby(KEYS.DEVICES, device, 1)
        );
      }

      await Promise.all(ops);
      appendSessionArchive(sessionRecord);

      return respond(200, {
        success: true,
        configured: true,
        totalVisits,
        uniqueVisitors,
        counted: true,
        newVisitor: isNewVisitor === 1,
      });
    }

    if (method === 'GET') {
      const [totalVisits, uniqueVisitors] = await Promise.all([
        getTotalVisitsCount(redis),
        getUniqueVisitorsCount(redis),
      ]);
      return respond(200, {
        success: true,
        configured: true,
        totalVisits,
        uniqueVisitors,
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
