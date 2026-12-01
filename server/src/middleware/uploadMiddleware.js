import path from 'node:path';
import multer from 'multer';
import {
  ALLOWED_RESUME_EXTENSIONS,
  ALLOWED_RESUME_MIMES,
  MAX_RESUME_BYTES,
} from '../utils/constants.js';
import { AppError } from '../utils/AppError.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_RESUME_BYTES,
    files: 1,
  },
  fileFilter(_req, file, cb) {
    const ext = path.extname(file.originalname || '').toLowerCase();
    const mimeOk = ALLOWED_RESUME_MIMES.includes(file.mimetype);
    const extOk = ALLOWED_RESUME_EXTENSIONS.includes(ext);

    if (!mimeOk || !extOk) {
      return cb(
        new AppError(
          415,
          'UNSUPPORTED_MEDIA_TYPE',
          'Only PDF (.pdf) and DOCX (.docx) resume files are allowed.'
        )
      );
    }

    return cb(null, true);
  },
});

export const uploadResumeMiddleware = (req, res, next) => {
  const singleUpload = upload.single('resume');
  singleUpload(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return next(
          new AppError(
            413,
            'FILE_TOO_LARGE',
            'Resume file must not exceed 5 MB.'
          )
        );
      }
      return next(
        new AppError(400, 'UPLOAD_ERROR', err.message || 'File upload failed.')
      );
    }

    return next(err);
  });
};
