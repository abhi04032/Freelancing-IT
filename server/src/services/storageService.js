import crypto from 'node:crypto';
import { getCloudinaryClient } from '../config/cloudinary.js';
import { getEnv } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { validateResumeMagicBytes } from '../utils/fileMagicBytes.js';
import { sanitizeFilename } from '../utils/sanitize.js';

const uploadBufferToCloudinary = (client, buffer, options) =>
  new Promise((resolve, reject) => {
    const stream = client.uploader.upload_stream(options, (error, result) => {
      if (error) return reject(error);
      return resolve(result);
    });
    stream.end(buffer);
  });

export const uploadPrivateResume = async (
  file,
  { cloudinaryClient = getCloudinaryClient() } = {}
) => {
  if (!file || !file.buffer) {
    throw new AppError(400, 'RESUME_REQUIRED', 'Resume file (PDF or DOCX) is required.');
  }

  const magicCheck = validateResumeMagicBytes(
    file.buffer,
    file.originalname,
    file.mimetype
  );

  if (!magicCheck.valid) {
    throw new AppError(
      415,
      'UNSUPPORTED_MEDIA_TYPE',
      magicCheck.reason || 'Invalid PDF or DOCX file.'
    );
  }

  if (!cloudinaryClient) {
    throw new AppError(
      503,
      'STORAGE_NOT_CONFIGURED',
      'Private resume storage is not configured on this server.'
    );
  }

  const { cloudinary: cfg } = getEnv();
  const safeName = sanitizeFilename(file.originalname);
  const publicId = `${crypto.randomUUID()}_${safeName}`;

  const result = await uploadBufferToCloudinary(cloudinaryClient, file.buffer, {
    resource_type: 'raw',
    type: 'authenticated',
    folder: cfg.resumeFolder,
    public_id: publicId,
    overwrite: false,
  });

  return {
    publicId: result.public_id,
    resourceType: result.resource_type || 'raw',
    deliveryType: result.type || 'authenticated',
    originalFilename: safeName,
    mimeType: file.mimetype,
    fileSizeBytes: file.size,
    storageProvider: 'cloudinary',
    uploadedAt: new Date(),
  };
};

export const deletePrivateResume = async (
  publicId,
  { cloudinaryClient = getCloudinaryClient(), throwOnError = false } = {}
) => {
  if (!publicId) return;
  if (!cloudinaryClient) {
    if (throwOnError) {
      throw new AppError(
        503,
        'STORAGE_NOT_CONFIGURED',
        'Private resume storage is not configured on this server.'
      );
    }
    return;
  }

  try {
    const result = await cloudinaryClient.uploader.destroy(publicId, {
      resource_type: 'raw',
      type: 'authenticated',
      invalidate: true,
    });
    if (
      throwOnError &&
      result?.result &&
      result.result !== 'ok' &&
      result.result !== 'not found'
    ) {
      throw new AppError(
        502,
        'STORAGE_DELETE_FAILED',
        'Unable to remove resume asset from private storage.'
      );
    }
  } catch (err) {
    if (throwOnError) {
      if (err instanceof AppError) throw err;
      throw new AppError(
        502,
        'STORAGE_DELETE_FAILED',
        'Unable to remove resume asset from private storage.'
      );
    }
    console.error('[storage] Failed to cleanup private resume:', err.message);
  }
};

export const generateSignedResumeUrl = (
  resume,
  {
    cloudinaryClient = getCloudinaryClient(),
    ttlSeconds = 120,
    attachment = true,
  } = {}
) => {
  if (!resume?.publicId) {
    throw new AppError(404, 'RESUME_NOT_FOUND', 'Resume file metadata not found.');
  }

  if (!cloudinaryClient) {
    throw new AppError(
      503,
      'STORAGE_NOT_CONFIGURED',
      'Private resume storage is not configured on this server.'
    );
  }

  const expiresAt = Math.floor(Date.now() / 1000) + ttlSeconds;
  const format = resume.originalFilename?.toLowerCase().endsWith('.docx')
    ? 'docx'
    : 'pdf';

  const signedUrl = cloudinaryClient.utils.private_download_url(
    resume.publicId,
    format,
    {
      resource_type: resume.resourceType || 'raw',
      type: resume.deliveryType || 'authenticated',
      expires_at: expiresAt,
      attachment,
    }
  );

  return {
    signedUrl,
    expiresInSeconds: ttlSeconds,
    filename: resume.originalFilename,
    mimeType: resume.mimeType,
    fileSizeBytes: resume.fileSizeBytes,
  };
};
