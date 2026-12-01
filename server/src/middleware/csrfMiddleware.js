import { getEnv } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

/**
 * Mitigates CSRF on cookie-authenticated mutating requests by verifying
 * Origin/Referer against configured CLIENT_ORIGIN allowlist and requiring
 * an explicit X-Requested-With header when cookies are present.
 */
export const verifyCsrfProtection = (req, _res, next) => {
  if (!MUTATING_METHODS.has(req.method)) {
    return next();
  }

  const { clientOrigins, isProduction } = getEnv();
  const originHeader = req.headers.origin;
  const refererHeader = req.headers.referer;

  if (originHeader) {
    const normalized = originHeader.replace(/\/$/, '');
    if (!clientOrigins.includes(normalized)) {
      return next(
        new AppError(403, 'CSRF_ORIGIN_MISMATCH', 'Cross-site request origin rejected.')
      );
    }
  } else if (refererHeader) {
    try {
      const refOrigin = new URL(refererHeader).origin.replace(/\/$/, '');
      if (!clientOrigins.includes(refOrigin)) {
        return next(
          new AppError(403, 'CSRF_ORIGIN_MISMATCH', 'Cross-site referer rejected.')
        );
      }
    } catch {
      return next(
        new AppError(403, 'CSRF_INVALID_REFERER', 'Invalid request referer.')
      );
    }
  } else if (isProduction && req.headers.cookie) {
    return next(
      new AppError(
        403,
        'CSRF_MISSING_ORIGIN',
        'Origin header is required for cookie-authenticated mutations.'
      )
    );
  }

  if (req.headers.cookie && req.headers['x-requested-with'] !== 'XMLHttpRequest') {
    return next(
      new AppError(
        403,
        'CSRF_HEADER_REQUIRED',
        'Missing required X-Requested-With header.'
      )
    );
  }

  return next();
};
