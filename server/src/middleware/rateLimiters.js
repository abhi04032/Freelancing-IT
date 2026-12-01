import rateLimit from 'express-rate-limit';

const buildLimitResponse = (message) => ({
  success: false,
  error: {
    code: 'RATE_LIMIT_EXCEEDED',
    message,
  },
});

export const globalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
  message: buildLimitResponse('Too many requests. Please try again later.'),
});

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: buildLimitResponse(
    'Too many login attempts. Please wait 15 minutes and try again.'
  ),
});

export const submissionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: buildLimitResponse(
    'Too many submissions from this IP. Please try again later.'
  ),
});
