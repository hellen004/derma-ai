const { admin } = require('../config/firebase');

/**
 * Verifies the Firebase ID token sent as `Authorization: Bearer <token>`.
 * Sets req.user = { uid, email } from the VERIFIED token only.
 * Never reads a user id from the request body/params/query.
 */
async function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({
      success: false,
      error: { message: 'Missing or malformed Authorization header.' },
    });
  }

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = { uid: decoded.uid, email: decoded.email || null };
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      error: { message: 'Invalid or expired authentication token.' },
    });
  }
}

module.exports = { requireAuth };
