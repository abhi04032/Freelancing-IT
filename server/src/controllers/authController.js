import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { getEnv } from '../config/env.js';
import { AUTH_COOKIE_NAME } from '../utils/constants.js';
import { AppError } from '../utils/AppError.js';

// Precomputed dummy hash used when email does not exist to equalize timing
const DUMMY_BCRYPT_HASH =
  '$2a$12$C6UzMDM.H6dfI/f/IKcEeO6H4r8vK8h5kQxJ5x0y3f9W3X2Y1Z0Oa';

const getCookieOptions = () => {
  const { cookieSecure, cookieSameSite } = getEnv();
  return {
    httpOnly: true,
    secure: cookieSecure,
    sameSite: cookieSameSite,
    path: '/',
  };
};

export const login = async (req, res, next) => {
  try {
    const { jwtSecret, jwtExpiresIn } = getEnv();
    if (!jwtSecret) {
      return next(
        new AppError(
          503,
          'AUTH_NOT_CONFIGURED',
          'Authentication service is not configured.'
        )
      );
    }

    const { email, password } = req.validatedBody;
    const admin = await Admin.findOne({ email }).select('+passwordHash');

    const hashToCompare = admin ? admin.passwordHash : DUMMY_BCRYPT_HASH;
    const passwordMatches = await bcrypt.compare(password, hashToCompare);
    console.info('[auth-diag] login check', {
      adminFound: Boolean(admin),
      hasPasswordHash: Boolean(admin?.passwordHash),
      passwordMatches: Boolean(passwordMatches),
    });

    if (!admin || !passwordMatches) {
      return next(
        new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.')
      );
    }

    if (!admin.isActive) {
      return next(
        new AppError(403, 'ACCOUNT_INACTIVE', 'Administrator account is disabled.')
      );
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = jwt.sign(
      { sub: admin._id.toString(), role: admin.role },
      jwtSecret,
      { expiresIn: jwtExpiresIn }
    );

    res.cookie(AUTH_COOKIE_NAME, token, {
      ...getCookieOptions(),
      maxAge: 8 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      data: {
        admin: {
          id: admin._id.toString(),
          name: admin.name,
          email: admin.email,
          role: admin.role,
        },
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const logout = (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, getCookieOptions());
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.',
  });
};

export const me = (req, res) =>
  res.status(200).json({
    success: true,
    data: {
      admin: req.admin,
    },
  });
