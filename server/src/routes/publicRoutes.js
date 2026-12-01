import { Router } from 'express';
import { createInquiryController } from '../controllers/inquiryController.js';
import { createCandidateController } from '../controllers/candidateController.js';
import { submissionLimiter } from '../middleware/rateLimiters.js';
import { uploadResumeMiddleware } from '../middleware/uploadMiddleware.js';
import { validateBody } from '../middleware/validateRequest.js';
import { createInquirySchema } from '../validators/inquiryValidator.js';
import { createCandidateSchema } from '../validators/candidateValidator.js';

export const createPublicRoutes = ({
  limiter = submissionLimiter,
  inquiryController = createInquiryController(),
  candidateController = createCandidateController(),
} = {}) => {
  const router = Router();

  router.post(
    '/inquiries',
    limiter,
    validateBody(createInquirySchema),
    inquiryController.createInquiry
  );

  router.post(
    '/candidates',
    limiter,
    uploadResumeMiddleware,
    validateBody(createCandidateSchema),
    candidateController.createCandidate
  );

  return router;
};

export default createPublicRoutes();
