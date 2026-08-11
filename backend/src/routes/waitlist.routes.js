const express = require('express');
const { join } = require('../controllers/waitlist.controller');
const { waitlistRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/', waitlistRateLimiter, join);

module.exports = router;
