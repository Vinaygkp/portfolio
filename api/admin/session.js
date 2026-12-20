import { createResponder } from '../_lib/redis.js';
import { isAdminConfigured, isAuthenticatedRequest } from '../_lib/auth.js';

export default async function handler(req, res) {
  const { isEdge, respond, handleOptions } = createResponder(req, res);
  const method = req.method || 'GET';

  if (method === 'OPTIONS') return handleOptions();
  if (method !== 'GET') {
    return respond(405, { success: false, error: 'Method not allowed' });
  }

  const configured = isAdminConfigured();
  const authenticated = configured && isAuthenticatedRequest(req, isEdge);

  return respond(200, {
    success: true,
    configured,
    authenticated,
  });
}
