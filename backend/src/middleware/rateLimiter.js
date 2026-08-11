const rateLimit = require('express-rate-limit');

/**
 * Protects the AI endpoint specifically (it's the cost center).
 * Keyed by authenticated uid, not IP, since requireAuth runs first.
 * windowMs/max come from env so free/premium tiers can differ later
 * without a code change.
 */
const aiRateLimiter = rateLimit({
  windowMs: Number(process.env.AI_RATE_LIMIT_WINDOW_MS) || 60_000,
  max: Number(process.env.AI_RATE_LIMIT_MAX_REQUESTS) || 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => (req.user ? req.user.uid : req.ip),
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: { message: 'Too many AI requests. Please slow down and try again shortly.' },
    });
  },
});

/**
 * Protects the public waitlist endpoint from being used as an email-bombing
 * or scraping vector. No auth exists yet at this point in the request, so
 * this is keyed by IP rather than uid.
 */
const waitlistRateLimiter = rateLimit({
  windowMs: 60 * 60_000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: { message: 'Too many attempts. Please try again later.' },
    });
  },
});

module.exports = { aiRateLimiter, waitlistRateLimiter };
