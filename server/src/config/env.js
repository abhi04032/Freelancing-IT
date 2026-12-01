import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DEFAULT_LOCAL_RESUME_DIR = path.resolve(
  __dirname,
  '../../private-uploads/resumes'
);

const parseOrigins = (raw) => {
  if (!raw) return ['http://localhost:5173'];
  return raw
    .split(',')
    .map((origin) => origin.trim().replace(/\/$/, ''))
    .filter(Boolean);
};

export const getEnv = () => {
  const nodeEnv = process.env.NODE_ENV || 'development';
  const isProduction = nodeEnv === 'production';

  return {
    nodeEnv,
    isProduction,
    isTest: nodeEnv === 'test',
    port: Number(process.env.PORT) || 5000,
    clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
    mongodbUri: (process.env.MONGODB_URI || '').trim(),
    jwtSecret: (process.env.JWT_SECRET || '').trim(),
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
    cookieSameSite:
      process.env.COOKIE_SAME_SITE || (isProduction ? 'none' : 'lax'),
    cookieSecure:
      process.env.COOKIE_SECURE !== undefined
        ? process.env.COOKIE_SECURE === 'true'
        : isProduction,
    storageMode: (process.env.RESUME_STORAGE_MODE || 'auto').toLowerCase(),
    localResumeDir: process.env.LOCAL_RESUME_DIR
      ? path.resolve(process.env.LOCAL_RESUME_DIR)
      : DEFAULT_LOCAL_RESUME_DIR,
    cloudinary: {
      cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
      apiKey: process.env.CLOUDINARY_API_KEY || '',
      apiSecret: process.env.CLOUDINARY_API_SECRET || '',
      resumeFolder:
        process.env.CLOUDINARY_RESUME_FOLDER ||
        'independent-it-career-support/resumes',
    },
    smtp: {
      host: process.env.SMTP_HOST || '',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      user: process.env.SMTP_USER || '',
      pass: process.env.SMTP_PASS || '',
      from: process.env.EMAIL_FROM || '',
      adminNotificationEmail: process.env.ADMIN_NOTIFICATION_EMAIL || '',
    },
  };
};

export const env = getEnv();

export const isCloudinaryConfigured = () => {
  const { cloudinary } = getEnv();
  return Boolean(cloudinary.cloudName && cloudinary.apiKey && cloudinary.apiSecret);
};

export const isSmtpConfigured = () => {
  const { smtp } = getEnv();
  return Boolean(smtp.host && smtp.user && smtp.pass && smtp.from);
};

const hasOuterQuotes = (value) =>
  value.startsWith('"') ||
  value.endsWith('"') ||
  value.startsWith("'") ||
  value.endsWith("'");

const validateMongoUriFormat = (uri) => {
  if (hasOuterQuotes(uri)) {
    throw new Error(
      'MONGODB_URI must not be wrapped in quotation marks (" or \'). Paste only the raw connection string into the Value field.'
    );
  }
  if (/^MONGODB_URI\s*=/i.test(uri)) {
    throw new Error(
      'MONGODB_URI value must not include the "MONGODB_URI=" prefix. Paste only the URI starting with "mongodb+srv://" or "mongodb://".'
    );
  }
  if (!uri.startsWith('mongodb://') && !uri.startsWith('mongodb+srv://')) {
    throw new Error(
      'Invalid MONGODB_URI scheme: expected connection string to start with "mongodb://" or "mongodb+srv://".'
    );
  }
  try {
    const parsed = new URL(uri);
    if (!parsed.hostname) {
      throw new Error('Missing database host');
    }
  } catch {
    throw new Error(
      'Invalid MONGODB_URI format. Copy the Node.js Drivers connection string directly from MongoDB Atlas without extra spaces or quotes.'
    );
  }
};

export const validateProductionEnv = () => {
  const current = getEnv();
  const requiredKeys = ['MONGODB_URI', 'JWT_SECRET', 'CLIENT_ORIGIN'];
  const missing = requiredKeys.filter((key) => !(process.env[key] || '').trim());

  if (current.isProduction && missing.length > 0) {
    throw new Error(
      `Missing required production environment variables: ${missing.join(', ')}`
    );
  }

  if (current.mongodbUri) {
    validateMongoUriFormat(current.mongodbUri);
  }

  if (current.isProduction) {
    if (hasOuterQuotes(current.jwtSecret)) {
      throw new Error(
        'JWT_SECRET must not contain wrapping quotation marks (" or \').'
      );
    }
    if (/^JWT_SECRET\s*=/i.test(current.jwtSecret)) {
      throw new Error(
        'JWT_SECRET value must not include the "JWT_SECRET=" prefix.'
      );
    }
    if (current.jwtSecret.length < 32) {
      throw new Error(
        `JWT_SECRET must be at least 32 characters in production (received length: ${current.jwtSecret.length}).`
      );
    }
    if (current.clientOrigins.includes('*')) {
      throw new Error(
        'CLIENT_ORIGIN must list explicit HTTPS origins in production (wildcard "*" is not allowed).'
      );
    }
    const invalidOrigin = current.clientOrigins.find(
      (origin) => !/^https?:\/\/[^/\s]+$/i.test(origin)
    );
    if (invalidOrigin) {
      throw new Error(
        `CLIENT_ORIGIN entries must start with "https://" (or "http://") without paths.`
      );
    }
  }

  if (!current.isTest) {
    if (!isCloudinaryConfigured() && current.storageMode !== 'cloudinary') {
      console.info(
        '[env] Cloudinary not configured; using temporary private local resume storage (server/private-uploads/resumes).'
      );
    }
    if (!isSmtpConfigured()) {
      console.info(
        '[env] SMTP not configured; notifications will log safely to server console without PII.'
      );
    }
  }

  return missing;
};
