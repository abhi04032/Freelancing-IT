import { Router } from 'express';
import { createAdminController } from '../controllers/adminController.js';
import { createCandidateController } from '../controllers/candidateController.js';
import { createInquiryController } from '../controllers/inquiryController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import {
  validateBody,
  validateObjectId,
  validateQuery,
} from '../middleware/validateRequest.js';
import {
  addNoteSchema,
  candidateQuerySchema,
  inquiryQuerySchema,
  updateFollowUpSchema,
  updateStatusSchema,
} from '../validators/adminValidator.js';

export const createAdminRoutes = ({
  authMiddleware = requireAdmin,
  adminController = createAdminController(),
  candidateController = createCandidateController(),
  inquiryController = createInquiryController(),
} = {}) => {
  const router = Router();

  // Protect every /api/admin/* endpoint with verified Admin authentication
  router.use(authMiddleware);

  // Dashboard Overview Metrics
  router.get('/stats', adminController.getStats);

  // Candidate Management
  router.get(
    '/candidates',
    validateQuery(candidateQuerySchema),
    candidateController.listCandidates
  );
  router.get(
    '/candidates/:id',
    validateObjectId('id'),
    candidateController.getCandidateById
  );
  router.patch(
    '/candidates/:id/status',
    validateObjectId('id'),
    validateBody(updateStatusSchema),
    candidateController.updateCandidateStatus
  );
  router.post(
    '/candidates/:id/notes',
    validateObjectId('id'),
    validateBody(addNoteSchema),
    candidateController.addCandidateNote
  );
  router.patch(
    '/candidates/:id/follow-up',
    validateObjectId('id'),
    validateBody(updateFollowUpSchema),
    candidateController.updateCandidateFollowUp
  );
  router.get(
    '/candidates/:id/resume',
    validateObjectId('id'),
    candidateController.getCandidateResume
  );
  router.delete(
    '/candidates/:id',
    validateObjectId('id'),
    candidateController.deleteCandidate
  );

  // Inquiry Management
  router.get(
    '/inquiries',
    validateQuery(inquiryQuerySchema),
    inquiryController.listInquiries
  );
  router.get(
    '/inquiries/:id',
    validateObjectId('id'),
    inquiryController.getInquiryById
  );
  router.patch(
    '/inquiries/:id/status',
    validateObjectId('id'),
    validateBody(updateStatusSchema),
    inquiryController.updateInquiryStatus
  );
  router.post(
    '/inquiries/:id/notes',
    validateObjectId('id'),
    validateBody(addNoteSchema),
    inquiryController.addInquiryNote
  );
  router.patch(
    '/inquiries/:id/follow-up',
    validateObjectId('id'),
    validateBody(updateFollowUpSchema),
    inquiryController.updateInquiryFollowUp
  );
  router.delete(
    '/inquiries/:id',
    validateObjectId('id'),
    inquiryController.deleteInquiry
  );

  return router;
};

export default createAdminRoutes();
