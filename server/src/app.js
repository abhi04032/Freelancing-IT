import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { getEnv } from './config/env.js';
import { globalApiLimiter } from './middleware/rateLimiters.js';
import { verifyCsrfProtection } from './middleware/csrfMiddleware.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import healthRoutes from './routes/healthRoutes.js';
import authRoutes from './routes/authRoutes.js';
import publicRoutes from './routes/publicRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

const requestLogger = (req, res, next) => {
  const { isTest } = getEnv();
  if (isTest) return next();

  const start = Date.now();
  res.on('finish', () => {
    const durationMs = Date.now() - start;
    // Privacy-safe structured log: never log request bodies, cookies, tokens, or PII
    console.info(
      `[http] ${req.method} ${req.originalUrl.split('?')[0]} ${res.statusCode} ${durationMs}ms`
    );
  });
  return next();
};

export const createApp = ({
  apiLimiter = globalApiLimiter,
  authRouter = authRoutes,
  publicRouter = publicRoutes,
  adminRouter = adminRoutes,
} = {}) => {
  const app = express();
  const { clientOrigins } = getEnv();

  // Required behind Render / Vercel reverse proxies for Secure cookies & IP rate limiting
  app.set('trust proxy', 1);

  app.use(
    helmet({
      referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    })
  );
  app.use(
    cors({
      origin(origin, callback) {
        const normalized = origin ? origin.replace(/\/$/, '') : origin;
        if (!normalized || clientOrigins.includes(normalized)) {
          return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS'));
      },
      credentials: true,
    })
  );
  app.use(cookieParser());
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false }));
  app.use(requestLogger);

  app.use('/api', apiLimiter);
  app.use('/api', healthRoutes);
  app.use('/api/auth', verifyCsrfProtection, authRouter);
  app.use('/api', publicRouter);
  app.use('/api/admin', verifyCsrfProtection, adminRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

export default createApp();
