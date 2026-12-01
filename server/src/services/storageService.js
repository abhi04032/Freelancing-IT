import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { getCloudinaryClient } from '../config/cloudinary.js';
import { getEnv } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { validateResumeMagicBytes } from '../utils/fileMagicBytes.js';
import { sanitizeFilename } from '../utils/sanitize.js';

const SAFE_STORAGE_KEY_REGEX = /^[a-zA-Z0-9._-]+$/;

const resolveLocalResumeDir = (overrideDir) =>
  path.resolve(overrideDir || getEnv().localResumeDir);

/**
 * Prevents directory traversal by ensuring a storage key is a single safe filename
 * strictly contained inside the private local resume directory.
 */
export const resolveSafeLocalResumePath = (storageKey, overrideDir) => {
  if (
    typeof storageKey !== 'string' ||
    !storageKey ||
    storageKey.includes('..') ||
    storageKey.includes('/') ||
    storageKey.includes('\\') ||
    storageKey.includes('%') ||
    storageKey.includes('\0') ||
    !SAFE_STORAGE_KEY_REGEX.test(storageKey) ||
    path.basename(storageKey) !== storageKey
  ) {
    throw new AppError(
      400,
      'INVALID_RESUME_KEY',
      'Invalid private resume storage identifier.'
    );
  }

  const baseDir = resolveLocalResumeDir(overrideDir);
  const resolvedPath = path.resolve(baseDir, storageKey);
  const normalizedBase = baseDir.endsWith(path.sep) ? baseDir : `${baseDir}${path.sep}`;

  if (!resolvedPath.startsWith(normalizedBase)) {
    throw new AppError(
      400,
      'INVALID_RESUME_KEY',
      'Invalid private resume storage path.'
    );
  }

  return resolvedPath;
};

const uploadBufferToCloudinary = (client, buffer, options) =>
  new Promise((resolve, reject) => {
    const stream = client.uploader.upload_stream(options, (error, result) => {
      if (error) return reject(error);
      return resolve(result);
    });
    stream.end(buffer);
  });

const selectUploadDriver = (cloudinaryClient, storageMode) => {
  if (storageMode === 'local') return 'local';
  if (storageMode === 'cloudinary') {
    if (!cloudinaryClient) {
      throw new AppError(
        503,
        'STORAGE_NOT_CONFIGURED',
        'Cloudinary storage mode is selected, but credentials are not configured.'
      );
    }
    return 'cloudinary';
  }
  return cloudinaryClient ? 'cloudinary' : 'local';
};

/**
 * Validates resume magic bytes (PDF/DOCX) and saves the file either to private
 * Cloudinary authenticated storage (when configured) or to private local storage
 * outside any public static folder for zero-budget development/learning.
 */
export const uploadPrivateResume = async (
  file,
  { cloudinaryClient = getCloudinaryClient(), localDir, storageMode } = {}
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

  const cfg = getEnv();
  const safeName = sanitizeFilename(file.originalname);
  const storageKey = `${crypto.randomUUID()}_${safeName}`;
  const driver = selectUploadDriver(
    cloudinaryClient,
    storageMode || cfg.storageMode
  );

  if (driver === 'cloudinary') {
    const result = await uploadBufferToCloudinary(cloudinaryClient, file.buffer, {
      resource_type: 'raw',
      type: 'authenticated',
      folder: cfg.cloudinary.resumeFolder,
      public_id: storageKey,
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
  }

  const targetDir = resolveLocalResumeDir(localDir);
  await fs.mkdir(targetDir, { recursive: true });
  const targetPath = resolveSafeLocalResumePath(storageKey, targetDir);
  await fs.writeFile(targetPath, file.buffer, { flag: 'wx' });

  return {
    publicId: storageKey,
    resourceType: 'local_file',
    deliveryType: 'private_local',
    originalFilename: safeName,
    mimeType: file.mimetype,
    fileSizeBytes: file.size,
    storageProvider: 'local',
    uploadedAt: new Date(),
  };
};

export const readLocalResumeBuffer = async (resume, { localDir } = {}) => {
  if (!resume?.publicId) {
    throw new AppError(404, 'RESUME_NOT_FOUND', 'Resume file metadata not found.');
  }

  const targetPath = resolveSafeLocalResumePath(resume.publicId, localDir);

  try {
    return await fs.readFile(targetPath);
  } catch (err) {
    if (err.code === 'ENOENT') {
      throw new AppError(
        404,
        'RESUME_FILE_MISSING',
        'Resume file is missing from temporary local storage (it may have expired after a restart).'
      );
    }
    throw new AppError(
      500,
      'STORAGE_READ_FAILED',
      'Unable to read private resume file.'
    );
  }
};

export const deletePrivateResume = async (
  publicId,
  {
    storageProvider,
    localDir,
    cloudinaryClient = getCloudinaryClient(),
    throwOnError = false,
  } = {}
) => {
  if (!publicId) return;

  const isLocal =
    storageProvider === 'local' ||
    (!storageProvider &&
      !cloudinaryClient &&
      SAFE_STORAGE_KEY_REGEX.test(publicId) &&
      !publicId.includes('/'));

  if (isLocal) {
    try {
      const targetPath = resolveSafeLocalResumePath(publicId, localDir);
      await fs.unlink(targetPath);
    } catch (err) {
      if (err.code === 'ENOENT') {
        return;
      }
      if (throwOnError) {
        if (err instanceof AppError) throw err;
        throw new AppError(
          502,
          'STORAGE_DELETE_FAILED',
          'Unable to remove resume file from private local storage.'
        );
      }
      console.error('[storage] Failed to cleanup local resume:', err.message);
    }
    return;
  }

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
