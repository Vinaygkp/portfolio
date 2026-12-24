import {
  KEYS,
  classifyTrafficSource,
  createResponder,
  getIstDateString,
  getLastNDates,
  getRedisInstance,
  readSessionArchive,
} from '../_lib/redis.js';
import { isAdminConfigured, isAuthenticatedRequest } from '../_lib/auth.js';

function parseQueryParams(req) {
  const rawUrl = req.url || '';
  const qIdx = rawUrl.indexOf('?');
  const params = new URLSearchParams(qIdx >= 0 ? rawUrl.slice(qIdx + 1) : '');
  return params;
}

function getDateRange(params) {
  const range = (params.get('range') || '14d').toLowerCase();
  const now = new Date();
  const todayStr = getIstDateString(now);

  if (range === 'today') {
    return { range: 'today', dates: [todayStr] };
  }
  if (range === 'yesterday') {
    const yStr = getIstDateString(new Date(now.getTime() - 86400000));
    return { range: 'yesterday', dates: [yStr] };
  }
  if (range === '7d') {
    return { range: '7d', dates: getLastNDates(7, now) };
  }
  if (range === '30d') {
    return { range: '30d', dates: getLastNDates(30, now) };
  }
  if (range === 'custom') {
    const from = params.get('from') || '';
    const to = params.get('to') || '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(from) && /^\d{4}-\d{2}-\d{2}$/.test(to) && from <= to) {
      const start = new Date(`${from}T00:00:00Z`);
      const end = new Date(`${to}T00:00:00Z`);
      const dates = [];
      for (let d = new Date(start); d <= end && dates.length < 90; d = new Date(d.getTime() + 86400000)) {
        dates.push(d.toISOString().slice(0, 10));
      }
      if (dates.length > 0) return { range: 'custom', dates };
    }
  }
  return { range: '14d', dates: getLastNDates(14, now) };
}

function mapHashToSortedList(hashObj, limit = 10) {
  if (!hashObj || typeof hashObj !== 'object') return [];
  return Object.entries(hashObj)
    .map(([name, count]) => ({ name, count: Number(count || 0) }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

function normalizeEvent(raw, profileMap) {
  if (!raw || typeof raw !== 'object') return null;
  const profile = profileMap.get(raw.vid);
  const ts = raw.ts || new Date().toISOString();
  const date = raw.date || ts.slice(0, 10);
  const rawCity = raw.city || profile?.city || 'Unknown';
  const country = raw.country || profile?.country || 'Unknown';
  const cleanCity = rawCity.includes(',') ? rawCity.split(',')[0].trim() : rawCity;
  const classified = raw.referrerDomain
    ? { source: raw.referrer || 'Direct', domain: raw.referrerDomain }
    : classifyTrafficSource(raw.referrer && raw.referrer !== 'Direct' ? `https://${raw.referrer}` : '');

  return {
    sessionId: raw.sessionId || `${raw.vid || 'anon'}_${ts}`,
    ts,
    date,
    vid: raw.vid || 'anonymous',
    device: raw.device || profile?.device || 'Unknown',
    deviceModel: raw.deviceModel || profile?.deviceModel || 'Unknown',
    os: raw.os || profile?.os || 'Unknown',
    osName: raw.osName || (raw.os ? String(raw.os).split(' ')[0] : 'Unknown'),
    browser: raw.browser || profile?.browser || 'Other',
    browserName: raw.browserName || (raw.browser ? String(raw.browser).split(' ')[0] : 'Other'),
    screen: raw.screen || profile?.screen || 'Unknown',
    country,
    state: raw.state || profile?.state || 'Unknown',
    city: cleanCity || 'Unknown',
    referrer: raw.referrer || classified.source || 'Direct',
    referrerDomain: raw.referrerDomain || classified.domain || 'Direct',
    landingPage: raw.landingPage || profile?.landingPage || raw.path || '/',
    pagesVisited: Array.isArray(raw.pagesVisited)
      ? raw.pagesVisited
      : Array.isArray(profile?.pagesVisited)
        ? profile.pagesVisited
        : [raw.path || '/'],
    visitType: raw.visitType || profile?.visitType || 'New',
    visitCount: Number(raw.visitCount || profile?.visitCount || 1),
    sessionDurationSec: Number(raw.sessionDurationSec ?? profile?.sessionDurationSec ?? 0),
    lastActivity: raw.lastActivity || profile?.lastVisit || ts,
    path: raw.path || '/',
  };
}

export default async function handler(req, res) {
  const { isEdge, respond, handleOptions } = createResponder(req, res);
  const method = req.method || 'GET';

  if (method === 'OPTIONS') return handleOptions();
  if (method !== 'GET') {
    return respond(405, { success: false, error: 'Method not allowed' });
  }

  if (!isAdminConfigured() || !isAuthenticatedRequest(req, isEdge)) {
    return respond(401, { success: false, error: 'Unauthorized' });
  }

  const redis = getRedisInstance();
  if (!redis) {
    return respond(503, {
      success: false,
      configured: false,
      error: 'Upstash Redis environment variables are not configured.',
    });
  }

  try {
    const params = parseQueryParams(req);
    const lookupVid = params.get('visitorId');

    // Single visitor detail panel lookup
    if (lookupVid) {
      const [rawProfile, rawEvents] = await Promise.all([
        redis.hget(KEYS.VISITORS_HASH, lookupVid),
        redis.lrange(KEYS.EVENTS_LIST, 0, 499),
      ]);
      const parsedProfile = rawProfile
        ? (typeof rawProfile === 'string' ? JSON.parse(rawProfile) : rawProfile)
        : null;
      const matchingEvents = (rawEvents || [])
        .map((e) => (typeof e === 'string' ? JSON.parse(e) : e))
        .filter((e) => e && e.vid === lookupVid);

      if (!parsedProfile && matchingEvents.length === 0) {
        return respond(404, { success: false, error: 'Visitor record not found.' });
      }

      const latest = matchingEvents[0] || {};
      const oldest = matchingEvents[matchingEvents.length - 1] || latest;
      const profile = parsedProfile
        ? {
            deviceModel: parsedProfile.device === 'Desktop' ? 'Desktop / PC' : 'Unknown',
            sessionDurationSec: 0,
            ...parsedProfile,
          }
        : {
        vid: lookupVid,
        firstVisit: oldest.ts,
        lastVisit: latest.ts,
        visitCount: latest.visitCount || matchingEvents.length,
        sessionsCount: latest.visitCount || matchingEvents.length,
        pageViews: matchingEvents.length,
        visitType: latest.visitType || 'New',
        device: latest.device || 'Unknown',
        deviceModel: latest.deviceModel || 'Unknown',
        os: latest.os || 'Unknown',
        browser: latest.browser || 'Other',
        screen: latest.screen || 'Unknown',
        sessionDurationSec: Number(latest.sessionDurationSec || 0),
        country: latest.country || 'Unknown',
        state: latest.state || 'Unknown',
        city: latest.city || 'Unknown',
        source: latest.referrer || 'Direct',
        referrerDomain: latest.referrerDomain || 'Direct',
        landingPage: latest.landingPage || latest.path || '/',
        pagesVisited: Array.from(new Set(matchingEvents.map((e) => e.path).filter(Boolean))),
        history: matchingEvents.map((e) => ({
          ts: e.ts,
          date: e.date,
          path: e.path || '/',
          referrer: e.referrer || 'Direct',
          visitType: e.visitType || 'New',
        })),
      };

      return respond(200, { success: true, visitor: profile });
    }

    const { range, dates } = getDateRange(params);
    const dateSet = new Set(dates);
    const nowMs = Date.now();
    const todayStr = getIstDateString(new Date(nowMs));

    const [
      totalVisitsRaw,
      totalUniqueRaw,
      totalPageViewsRaw,
      todayVisitsRaw,
      todayUniqueRaw,
      activeVisitorsRaw,
      visitorsHashRaw,
      sessionsHashRaw,
      countriesHash,
      citiesHash,
      browsersHash,
      osHash,
      devicesHash,
      referrersHash,
      pagesHash,
      rawEvents,
      dailyViewsArr,
      dailyUniqueArr,
      dailySessionsArr,
    ] = await Promise.all([
      redis.get(KEYS.TOTAL_VIEWS),
      redis.scard(KEYS.UNIQUE_SET),
      redis.get(KEYS.PAGE_VIEWS),
      redis.get(KEYS.dailySessions(todayStr)),
      redis.scard(KEYS.dailyUnique(todayStr)),
      redis.zcount(KEYS.ACTIVE_ZSET, nowMs - 5 * 60 * 1000, '+inf'),
      redis.hgetall(KEYS.VISITORS_HASH),
      redis.hgetall(KEYS.SESSIONS_HASH),
      redis.hgetall(KEYS.COUNTRIES),
      redis.hgetall(KEYS.CITIES),
      redis.hgetall(KEYS.BROWSERS),
      redis.hgetall(KEYS.OS),
      redis.hgetall(KEYS.DEVICES),
      redis.hgetall(KEYS.REFERRERS),
      redis.hgetall(KEYS.PAGES),
      redis.lrange(KEYS.EVENTS_LIST, 0, -1),
      Promise.all(dates.map((d) => redis.get(KEYS.dailyViews(d)))),
      Promise.all(dates.map((d) => redis.scard(KEYS.dailyUnique(d)))),
      Promise.all(dates.map((d) => redis.get(KEYS.dailySessions(d)))),
    ]);

    const profileMap = new Map();
    let returningVisitors = 0;
    if (visitorsHashRaw && typeof visitorsHashRaw === 'object') {
      for (const [vid, rawVal] of Object.entries(visitorsHashRaw)) {
        try {
          const p = typeof rawVal === 'string' ? JSON.parse(rawVal) : rawVal;
          if (p && typeof p === 'object') {
            profileMap.set(vid, p);
            if (p.visitType === 'Returning' || Number(p.visitCount || 0) > 1) {
              returningVisitors += 1;
            }
          }
        } catch {}
      }
    }

    // Merge SESSIONS_HASH, EVENTS_LIST, and local JSONL archive, deduplicating by sessionId
    const seenSessionKeys = new Set();
    const allEvents = [];
    const pushRaw = (entry) => {
      try {
        const obj = typeof entry === 'string' ? JSON.parse(entry) : entry;
        const norm = normalizeEvent(obj, profileMap);
        if (!norm) return;
        const dedupKey = norm.sessionId || `${norm.vid}_${norm.ts}`;
        if (seenSessionKeys.has(dedupKey)) return;
        seenSessionKeys.add(dedupKey);
        allEvents.push(norm);
      } catch {}
    };

    if (sessionsHashRaw && typeof sessionsHashRaw === 'object') {
      Object.values(sessionsHashRaw).forEach(pushRaw);
    }
    (rawEvents || []).forEach(pushRaw);
    readSessionArchive().forEach(pushRaw);

    // Filter options derived from all stored events
    const uniq = (arr) => Array.from(new Set(arr.filter(Boolean))).sort();
    const filterOptions = {
      devices: uniq(allEvents.map((e) => e.device)),
      os: uniq(allEvents.map((e) => e.osName)),
      browsers: uniq(allEvents.map((e) => e.browserName)),
      countries: uniq(allEvents.map((e) => e.country)),
      sources: uniq(allEvents.map((e) => e.referrer)),
    };

    // Apply filters
    const fDevice = (params.get('device') || '').trim();
    const fOs = (params.get('os') || '').trim();
    const fBrowser = (params.get('browser') || '').trim();
    const fCountry = (params.get('country') || '').trim();
    const fSource = (params.get('source') || '').trim();
    const fVisitType = (params.get('visitType') || '').trim();
    const fSearch = (params.get('search') || '').trim().toLowerCase();

    const filteredEvents = allEvents.filter((ev) => {
      if (!dateSet.has(ev.date)) return false;
      if (fDevice && ev.device !== fDevice) return false;
      if (fOs && ev.osName !== fOs) return false;
      if (fBrowser && ev.browserName !== fBrowser) return false;
      if (fCountry && ev.country !== fCountry) return false;
      if (fSource && ev.referrer !== fSource) return false;
      if (fVisitType && ev.visitType !== fVisitType) return false;
      if (fSearch) {
        const hay = `${ev.vid} ${ev.city} ${ev.country} ${ev.referrerDomain} ${ev.path}`.toLowerCase();
        if (!hay.includes(fSearch)) return false;
      }
      return true;
    });

    // Daily series with New vs Returning breakdown from events
    const dailyNewMap = new Map();
    const dailyRetMap = new Map();
    for (const ev of allEvents) {
      if (!dateSet.has(ev.date)) continue;
      if (ev.visitType === 'Returning') {
        dailyRetMap.set(ev.date, (dailyRetMap.get(ev.date) || 0) + 1);
      } else {
        dailyNewMap.set(ev.date, (dailyNewMap.get(ev.date) || 0) + 1);
      }
    }

    const dailySeries = dates.map((date, idx) => ({
      date,
      views: Number(dailyViewsArr[idx] || 0),
      sessions: Number(dailySessionsArr[idx] || 0),
      visitors: Number(dailyUniqueArr[idx] || 0),
      newVisitors: dailyNewMap.get(date) || 0,
      returningVisitors: dailyRetMap.get(date) || 0,
    }));

    // Sorting & Pagination
    const sortBy = params.get('sortBy') || 'ts';
    const sortDir = params.get('sortDir') === 'asc' ? 1 : -1;
    filteredEvents.sort((a, b) => {
      const av = a[sortBy] ?? '';
      const bv = b[sortBy] ?? '';
      if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * sortDir;
      return String(av).localeCompare(String(bv)) * sortDir;
    });

    const page = Math.max(1, Number(params.get('page') || 1));
    const limit = Math.min(100, Math.max(5, Number(params.get('limit') || 10)));
    const totalRows = filteredEvents.length;
    const totalPages = Math.max(1, Math.ceil(totalRows / limit));
    const safePage = Math.min(page, totalPages);
    const pagedRows = filteredEvents.slice((safePage - 1) * limit, safePage * limit);

    // Traffic Source Analysis (count, percentage, top domains, landing pages)
    const countriesList = mapHashToSortedList(countriesHash, 12);
    const citiesList = mapHashToSortedList(citiesHash, 12);
    const rawSourcesList = mapHashToSortedList(referrersHash, 12);
    const totalSourceHits = rawSourcesList.reduce((acc, s) => acc + s.count, 0) || 1;

    const trafficSources = rawSourcesList.map((s) => {
      const matching = allEvents.filter((e) => e.referrer === s.name);
      const domainCounts = {};
      const landingCounts = {};
      for (const e of matching) {
        domainCounts[e.referrerDomain] = (domainCounts[e.referrerDomain] || 0) + 1;
        landingCounts[e.landingPage] = (landingCounts[e.landingPage] || 0) + 1;
      }
      return {
        name: s.name,
        count: s.count,
        percentage: Math.round((s.count / totalSourceHits) * 100),
        topDomains: mapHashToSortedList(domainCounts, 3),
        topLandingPages: mapHashToSortedList(landingCounts, 3),
      };
    });

    const totalUniqueVisitors = Number(totalUniqueRaw || 0);
    const newVisitors = Math.max(0, totalUniqueVisitors - returningVisitors);
    const totalVisits = Math.max(Number(totalVisitsRaw || 0), totalUniqueVisitors);
    const totalPageViews = Math.max(
      Number(totalPageViewsRaw || 0),
      totalVisits,
      totalUniqueVisitors
    );
    const todayUniqueVisitors = Number(todayUniqueRaw || 0);
    const todayVisits = Math.max(Number(todayVisitsRaw || 0), todayUniqueVisitors);
    const newDevicesInRange = new Set(
      filteredEvents.filter((e) => e.visitType === 'New').map((e) => e.vid)
    ).size;

    return respond(200, {
      success: true,
      configured: true,
      range,
      overview: {
        totalVisits,
        totalUniqueVisitors,
        todayVisits,
        todayUniqueVisitors,
        activeVisitors: Number(activeVisitorsRaw || 0),
        activeTimeoutSeconds: 300,
        returningVisitors,
        newVisitors,
        totalPageViews,
        newDevices: newDevicesInRange,
        topCountry: countriesList[0] || { name: 'Unknown', count: 0 },
        topTrafficSource: rawSourcesList[0] || { name: 'Direct', count: 0 },
      },
      dailySeries,
      breakdowns: {
        devices: mapHashToSortedList(devicesHash, 5),
        browsers: mapHashToSortedList(browsersHash, 8),
        os: mapHashToSortedList(osHash, 8),
        countries: countriesList,
        cities: citiesList,
        trafficSources,
        pages: mapHashToSortedList(pagesHash, 10),
      },
      filterOptions,
      table: {
        rows: pagedRows,
        total: totalRows,
        page: safePage,
        limit,
        totalPages,
      },
    });
  } catch (error) {
    console.error('Admin analytics API error:', error);
    return respond(500, {
      success: false,
      error: 'Failed to load analytics data.',
    });
  }
}
