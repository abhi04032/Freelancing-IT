import Candidate from '../models/Candidate.js';
import {
  deletePrivateResume,
  generateSignedResumeUrl,
  readLocalResumeBuffer,
  uploadPrivateResume,
} from '../services/storageService.js';
import { sendCandidateNotifications } from '../services/emailService.js';
import {
  appendInternalNote,
  buildSearchClause,
  buildSortOption,
  paginateQuery,
  transitionDocumentStatus,
  updateFollowUpSchedule,
} from '../services/pipelineService.js';
import { sanitizeCandidateSummary } from '../services/statsService.js';
import { AppError } from '../utils/AppError.js';
import { sanitizeFilename } from '../utils/sanitize.js';

export const createCandidateController = ({
  CandidateModel = Candidate,
  uploadResume = uploadPrivateResume,
  removeResume = deletePrivateResume,
  getSignedResume = generateSignedResumeUrl,
  readLocalResume = readLocalResumeBuffer,
  notifyCandidate = sendCandidateNotifications,
  fetchRemoteResume = fetch,
} = {}) => ({
  async createCandidate(req, res, next) {
    let uploadedResume = null;

    try {
      if (!req.file) {
        return next(
          new AppError(
            400,
            'RESUME_REQUIRED',
            'Resume file (PDF or DOCX, max 5 MB) is required.'
          )
        );
      }

      const { website: _honeypot, ...payload } = req.validatedBody;

      uploadedResume = await uploadResume(req.file);

      const candidate = await CandidateModel.create({
        ...payload,
        resume: uploadedResume,
        consentRecordedAt: new Date(),
        status: 'New',
        statusHistory: [{ status: 'New', changedBy: null, changedAt: new Date() }],
      });

      await notifyCandidate(candidate);

      return res.status(201).json({
        success: true,
        message: 'Profile submitted successfully.',
        data: {
          id: candidate._id.toString(),
          status: candidate.status,
          consentToShare: candidate.consentToShare,
          createdAt: candidate.createdAt,
        },
      });
    } catch (err) {
      if (uploadedResume?.publicId) {
        await removeResume(uploadedResume.publicId, {
          storageProvider: uploadedResume.storageProvider,
        });
      }
      return next(err);
    }
  },

  async listCandidates(req, res, next) {
    try {
      const {
        page,
        limit,
        search,
        sort,
        status,
        consentToShare,
        employmentStatus,
      } = req.validatedQuery;

      const filter = {};
      if (status) filter.status = status;
      if (consentToShare !== undefined) {
        filter.consentToShare = consentToShare === 'true';
      }
      if (employmentStatus) filter.employmentStatus = employmentStatus;

      const searchClause = buildSearchClause(search, [
        'fullName',
        'email',
        'currentLocation',
        'primaryTechnology',
        'secondarySkills',
      ]);
      if (searchClause) Object.assign(filter, searchClause);

      const data = await paginateQuery({
        Model: CandidateModel,
        filter,
        sort: buildSortOption(sort),
        page,
        limit,
        projection: '-resume.publicId',
        transformItem: sanitizeCandidateSummary,
      });

      return res.status(200).json({
        success: true,
        data,
      });
    } catch (err) {
      return next(err);
    }
  },

  async getCandidateById(req, res, next) {
    try {
      const candidate = await CandidateModel.findById(req.params.id)
        .select('-resume.publicId')
        .lean();

      if (!candidate) {
        return next(new AppError(404, 'NOT_FOUND', 'Candidate profile not found.'));
      }

      return res.status(200).json({
        success: true,
        data: { candidate: sanitizeCandidateSummary(candidate) },
      });
    } catch (err) {
      return next(err);
    }
  },

  async updateCandidateStatus(req, res, next) {
    try {
      const candidate = await transitionDocumentStatus({
        Model: CandidateModel,
        id: req.params.id,
        status: req.validatedBody.status,
        adminId: req.admin.id,
        notFoundMessage: 'Candidate profile not found.',
        transform: sanitizeCandidateSummary,
      });

      return res.status(200).json({
        success: true,
        message: 'Candidate status updated.',
        data: { candidate },
      });
    } catch (err) {
      return next(err);
    }
  },

  async addCandidateNote(req, res, next) {
    try {
      const internalNotes = await appendInternalNote({
        Model: CandidateModel,
        id: req.params.id,
        note: req.validatedBody.note,
        admin: req.admin,
        notFoundMessage: 'Candidate profile not found.',
      });

      return res.status(201).json({
        success: true,
        message: 'Internal note added.',
        data: { internalNotes },
      });
    } catch (err) {
      return next(err);
    }
  },

  async updateCandidateFollowUp(req, res, next) {
    try {
      const candidate = await updateFollowUpSchedule({
        Model: CandidateModel,
        id: req.params.id,
        nextFollowUpAt: req.validatedBody.nextFollowUpAt,
        followUpNote: req.validatedBody.followUpNote,
        notFoundMessage: 'Candidate profile not found.',
        transform: sanitizeCandidateSummary,
      });

      return res.status(200).json({
        success: true,
        message: 'Follow-up schedule updated.',
        data: { candidate },
      });
    } catch (err) {
      return next(err);
    }
  },

  async getCandidateResume(req, res, next) {
    try {
      const candidate = await CandidateModel.findById(req.params.id)
        .select('resume')
        .lean();

      if (!candidate) {
        return next(new AppError(404, 'NOT_FOUND', 'Candidate profile not found.'));
      }

      if (candidate.resume?.storageProvider === 'local') {
        console.info(
          `[audit] Admin ${req.admin.id} accessed resume for candidate ${req.params.id}`
        );

        if (req.query.download === 'stream') {
          const buffer = await readLocalResume(candidate.resume);
          const safeFilename = sanitizeFilename(candidate.resume.originalFilename);

          res.setHeader(
            'Content-Type',
            candidate.resume.mimeType || 'application/octet-stream'
          );
          res.setHeader(
            'Content-Disposition',
            `attachment; filename="${safeFilename}"`
          );
          res.setHeader('X-Content-Type-Options', 'nosniff');
          res.setHeader('Cache-Control', 'no-store');
          return res.status(200).send(buffer);
        }

        return res.status(200).json({
          success: true,
          data: {
            storageProvider: 'local',
            streamPath: `/api/admin/candidates/${req.params.id}/resume?download=stream`,
            filename: candidate.resume.originalFilename,
            mimeType: candidate.resume.mimeType,
            fileSizeBytes: candidate.resume.fileSizeBytes,
          },
        });
      }

      const access = getSignedResume(candidate.resume);

      console.info(
        `[audit] Admin ${req.admin.id} accessed resume for candidate ${req.params.id}`
      );

      if (req.query.download === 'stream') {
        const upstream = await fetchRemoteResume(access.signedUrl);
        if (!upstream.ok) {
          return next(
            new AppError(
              502,
              'STORAGE_FETCH_FAILED',
              'Failed to retrieve resume from private storage.'
            )
          );
        }

        const buffer = Buffer.from(await upstream.arrayBuffer());
        const safeFilename = sanitizeFilename(access.filename);

        res.setHeader(
          'Content-Type',
          access.mimeType || 'application/octet-stream'
        );
        res.setHeader(
          'Content-Disposition',
          `attachment; filename="${safeFilename}"`
        );
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Cache-Control', 'no-store');
        return res.status(200).send(buffer);
      }

      return res.status(200).json({
        success: true,
        data: access,
      });
    } catch (err) {
      return next(err);
    }
  },

  async deleteCandidate(req, res, next) {
    try {
      const candidate = await CandidateModel.findById(req.params.id)
        .select('resume.publicId resume.storageProvider')
        .lean();

      if (!candidate) {
        return next(new AppError(404, 'NOT_FOUND', 'Candidate profile not found.'));
      }

      if (candidate.resume?.publicId) {
        await removeResume(candidate.resume.publicId, {
          storageProvider: candidate.resume.storageProvider,
          throwOnError: true,
        });
      }

      await CandidateModel.deleteOne({ _id: candidate._id });

      console.info(
        `[audit] Admin ${req.admin.id} permanently deleted candidate ${req.params.id}`
      );

      return res.status(200).json({
        success: true,
        message: 'Candidate profile and private resume permanently deleted.',
      });
    } catch (err) {
      return next(err);
    }
  },
});

export const {
  createCandidate,
  listCandidates,
  getCandidateById,
  updateCandidateStatus,
  addCandidateNote,
  updateCandidateFollowUp,
  getCandidateResume,
  deleteCandidate,
} = createCandidateController();
