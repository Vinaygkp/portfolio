import { createResponder, getRedisInstance, hashIpForRateLimit, readJsonBody } from '../_lib/redis.js';
import {
  buildSessionCookie,
  createSessionToken,
  isAdminConfigured,
  verifyAdminCredentials,
} from '../_lib/auth.js';

export default async function handler(req, res) {
  const { isEdge, respond, handleOptions } = createResponder(req, res);
  const method = req.method || 'POST';

  if (method === 'OPTIONS') return handleOptions();
  if (method !== 'POST') {
    return respond(405, { success: false, error: 'Method not allowed' });
  }

  if (!isAdminConfigured()) {
    return respond(503, {
      success: false,
      configured: false,
      error: 'Admin authentication is not configured. Set ADMIN_PASSWORD in environment variables.',
    });
  }

  try {
    const redis = getRedisInstance();
    if (redis) {
      try {
        const ipHash = hashIpForRateLimit(req, isEdge);
        const rlKey = `portfolio:admin_rl:${ipHash}`;
        const attempts = await redis.incr(rlKey);
        if (attempts === 1) await redis.expire(rlKey, 300);
        if (attempts > 15) {
          return respond(429, {
            success: false,
            configured: true,
            error: 'Too many login attempts. Please wait a few minutes.',
          });
        }
      } catch (rlErr) {
        console.error('Admin login rate-limit check failed:', rlErr);
      }
    }

    const body = await readJsonBody(req, isEdge);
    if (!verifyAdminCredentials(body?.username, body?.password)) {
      return respond(401, {
        success: false,
        configured: true,
        error: 'Invalid username or password.',
      });
    }

    const token = createSessionToken();
    return respond(
      200,
      { success: true, configured: true, authenticated: true },
      { 'Set-Cookie': buildSessionCookie(token, 86400) }
    );
  } catch (error) {
    console.error('Admin login API error:', error);
    return respond(500, {
      success: false,
      configured: true,
      error: 'Authentication service error.',
    });
  }
}
