import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { getEnv } from '../config/env.js';
import { AUTH_COOKIE_NAME } from '../utils/constants.js';
import { AppError } from '../utils/AppError.js';

export const requireAdmin = async (req, _res, next) => {
  try {
    const { jwtSecret } = getEnv();
    if (!jwtSecret) {
      return next(
        new AppError(
          503,
          'AUTH_NOT_CONFIGURED',
          'Authentication service is not configured.'
        )
      );
    }

    const cookieToken = req.cookies?.[AUTH_COOKIE_NAME];
    const authHeader = req.headers.authorization;
    const bearerToken =
      authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : null;
    const token = cookieToken || bearerToken;

    if (!token) {
      return next(
        new AppError(401, 'UNAUTHORIZED', 'Authentication is required.')
      );
    }

    let decoded;
    try {
      decoded = jwt.verify(token, jwtSecret);
    } catch {
      return next(
        new AppError(401, 'INVALID_TOKEN', 'Session is invalid or expired.')
      );
    }

    const admin = await Admin.findById(decoded.sub).select(
      '_id name email role isActive'
    );

    if (!admin) {
      return next(
        new AppError(401, 'UNAUTHORIZED', 'Administrator account not found.')
      );
    }

    if (!admin.isActive) {
      return next(
        new AppError(403, 'ACCOUNT_INACTIVE', 'Administrator account is disabled.')
      );
    }

    req.admin = {
      id: admin._id.toString(),
      name: admin.name,
      email: admin.email,
      role: admin.role,
    };

    return next();
  } catch (err) {
    return next(err);
  }
};
