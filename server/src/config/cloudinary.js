import { v2 as cloudinary } from 'cloudinary';
import { getEnv, isCloudinaryConfigured } from './env.js';

export const getCloudinaryClient = () => {
  if (!isCloudinaryConfigured()) {
    return null;
  }

  const { cloudinary: cfg } = getEnv();
  cloudinary.config({
    cloud_name: cfg.cloudName,
    api_key: cfg.apiKey,
    api_secret: cfg.apiSecret,
    secure: true,
  });

  return cloudinary;
};
