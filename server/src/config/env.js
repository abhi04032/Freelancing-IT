import dotenv from 'dotenv';

dotenv.config();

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
    mongodbUri: process.env.MONGODB_URI || '',
    jwtSecret: process.env.JWT_SECRET || '',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
    cookieSameSite:
      process.env.COOKIE_SAME_SITE || (isProduction ? 'none' : 'lax'),
    cookieSecure:
      process.env.COOKIE_SECURE !== undefined
        ? process.env.COOKIE_SECURE === 'true'
        : isProduction,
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

export const validateProductionEnv = () => {
  const current = getEnv();
  const requiredKeys = ['MONGODB_URI', 'JWT_SECRET', 'CLIENT_ORIGIN'];
  const missing = requiredKeys.filter((key) => !process.env[key]);

  if (current.isProduction && missing.length > 0) {
    throw new Error(
      `Missing required production environment variables: ${missing.join(', ')}`
    );
  }

  if (current.isProduction && current.jwtSecret.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters in production.');
  }

  if (current.isProduction && current.clientOrigins.includes('*')) {
    throw new Error(
      'CLIENT_ORIGIN must list explicit HTTPS origins in production (wildcard "*" is not allowed).'
    );
  }

  if (!current.isTest) {
    if (!isCloudinaryConfigured()) {
      console.warn(
        '[env] Cloudinary credentials are not set. Resume uploads will return 503 until configured.'
      );
    }
    if (!isSmtpConfigured()) {
      console.warn(
        '[env] SMTP credentials are not set. Email notifications will be skipped.'
      );
    }
  }

  return missing;
};
