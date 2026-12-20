import { createResponder } from '../_lib/redis.js';
import { buildSessionCookie } from '../_lib/auth.js';

export default async function handler(req, res) {
  const { respond, handleOptions } = createResponder(req, res);
  const method = req.method || 'POST';

  if (method === 'OPTIONS') return handleOptions();
  if (method !== 'POST') {
    return respond(405, { success: false, error: 'Method not allowed' });
  }

  return respond(
    200,
    { success: true, authenticated: false },
    { 'Set-Cookie': buildSessionCookie('', 0) }
  );
}
