import {
  KEYS,
  createResponder,
  getLastNDates,
  getRedisInstance,
} from '../_lib/redis.js';
import { isAdminConfigured, isAuthenticatedRequest } from '../_lib/auth.js';

function mapHashToSortedList(hashObj, limit = 10) {
  if (!hashObj || typeof hashObj !== 'object') return [];
  return Object.entries(hashObj)
    .map(([name, count]) => ({ name, count: Number(count || 0) }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

function getQueryRangeDays(req, isEdge) {
  let rawUrl = '';
  if (isEdge) {
    rawUrl = req.url || '';
  } else {
    rawUrl = req.url || '';
  }
  const match = rawUrl.match(/[?&]range=(7d|14d|30d)/i);
  if (!match) return 14;
  const val = match[1].toLowerCase();
  if (val === '7d') return 7;
  if (val === '30d') return 30;
  return 14;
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
    const rangeDays = getQueryRangeDays(req, isEdge);
    const dates = getLastNDates(rangeDays);
    const last7Dates = getLastNDates(7);
    const last30Dates = getLastNDates(30);
    const today = dates[dates.length - 1];

    const [
      totalViewsRaw,
      totalUniqueRaw,
      todayUniqueRaw,
      weeklyUniqueKeys,
      monthlyUniqueKeys,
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
    ] = await Promise.all([
      redis.get(KEYS.TOTAL_VIEWS),
      redis.scard(KEYS.UNIQUE_SET),
      redis.scard(KEYS.dailyUnique(today)),
      redis.sunion(...last7Dates.map((d) => KEYS.dailyUnique(d))),
      redis.sunion(...last30Dates.map((d) => KEYS.dailyUnique(d))),
      redis.hgetall(KEYS.COUNTRIES),
      redis.hgetall(KEYS.CITIES),
      redis.hgetall(KEYS.BROWSERS),
      redis.hgetall(KEYS.OS),
      redis.hgetall(KEYS.DEVICES),
      redis.hgetall(KEYS.REFERRERS),
      redis.hgetall(KEYS.PAGES),
      redis.lrange(KEYS.EVENTS_LIST, 0, 49),
      Promise.all(dates.map((d) => redis.get(KEYS.dailyViews(d)))),
      Promise.all(dates.map((d) => redis.scard(KEYS.dailyUnique(d)))),
    ]);

    const dailySeries = dates.map((date, idx) => ({
      date,
      views: Number(dailyViewsArr[idx] || 0),
      visitors: Number(dailyUniqueArr[idx] || 0),
    }));

    const recentActivity = (rawEvents || [])
      .map((entry) => {
        if (typeof entry === 'object' && entry !== null) return entry;
        try {
          return JSON.parse(entry);
        } catch {
          return null;
        }
      })
      .filter(Boolean);

    return respond(200, {
      success: true,
      configured: true,
      range: `${rangeDays}d`,
      overview: {
        totalViews: Number(totalViewsRaw || 0),
        uniqueVisitors: Number(totalUniqueRaw || 0),
        todayVisitors: Number(todayUniqueRaw || 0),
        weeklyVisitors: Array.isArray(weeklyUniqueKeys) ? weeklyUniqueKeys.length : 0,
        monthlyVisitors: Array.isArray(monthlyUniqueKeys) ? monthlyUniqueKeys.length : 0,
      },
      dailySeries,
      breakdowns: {
        devices: mapHashToSortedList(devicesHash, 5),
        browsers: mapHashToSortedList(browsersHash, 8),
        os: mapHashToSortedList(osHash, 8),
        countries: mapHashToSortedList(countriesHash, 10),
        cities: mapHashToSortedList(citiesHash, 10),
        referrers: mapHashToSortedList(referrersHash, 10),
        pages: mapHashToSortedList(pagesHash, 10),
      },
      recentActivity,
    });
  } catch (error) {
    console.error('Admin analytics API error:', error);
    return respond(500, {
      success: false,
      error: 'Failed to load analytics data.',
    });
  }
}
