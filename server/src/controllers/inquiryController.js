import Inquiry from '../models/Inquiry.js';
import { sendInquiryNotifications } from '../services/emailService.js';
import {
  appendInternalNote,
  buildSearchClause,
  buildSortOption,
  paginateQuery,
  transitionDocumentStatus,
  updateFollowUpSchedule,
} from '../services/pipelineService.js';
import { AppError } from '../utils/AppError.js';

export const createInquiryController = ({
  InquiryModel = Inquiry,
  notifyInquiry = sendInquiryNotifications,
} = {}) => ({
  async createInquiry(req, res, next) {
    try {
      const { website: _honeypot, ...payload } = req.validatedBody;

      const inquiry = await InquiryModel.create({
        ...payload,
        status: 'New',
        statusHistory: [{ status: 'New', changedBy: null, changedAt: new Date() }],
      });

      await notifyInquiry(inquiry);

      return res.status(201).json({
        success: true,
        message: 'Inquiry submitted successfully.',
        data: {
          id: inquiry._id.toString(),
          status: inquiry.status,
          createdAt: inquiry.createdAt,
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  async listInquiries(req, res, next) {
    try {
      const { page, limit, search, sort, status, serviceRequired } =
        req.validatedQuery;

      const filter = {};
      if (status) filter.status = status;
      if (serviceRequired) filter.serviceRequired = serviceRequired;

      const searchClause = buildSearchClause(search, [
        'fullName',
        'email',
        'phone',
        'message',
      ]);
      if (searchClause) Object.assign(filter, searchClause);

      const data = await paginateQuery({
        Model: InquiryModel,
        filter,
        sort: buildSortOption(sort),
        page,
        limit,
      });

      return res.status(200).json({
        success: true,
        data,
      });
    } catch (err) {
      return next(err);
    }
  },

  async getInquiryById(req, res, next) {
    try {
      const inquiry = await InquiryModel.findById(req.params.id).lean();
      if (!inquiry) {
        return next(new AppError(404, 'NOT_FOUND', 'Inquiry not found.'));
      }

      return res.status(200).json({
        success: true,
        data: { inquiry },
      });
    } catch (err) {
      return next(err);
    }
  },

  async updateInquiryStatus(req, res, next) {
    try {
      const inquiry = await transitionDocumentStatus({
        Model: InquiryModel,
        id: req.params.id,
        status: req.validatedBody.status,
        adminId: req.admin.id,
        notFoundMessage: 'Inquiry not found.',
      });

      return res.status(200).json({
        success: true,
        message: 'Inquiry status updated.',
        data: { inquiry },
      });
    } catch (err) {
      return next(err);
    }
  },

  async addInquiryNote(req, res, next) {
    try {
      const internalNotes = await appendInternalNote({
        Model: InquiryModel,
        id: req.params.id,
        note: req.validatedBody.note,
        admin: req.admin,
        notFoundMessage: 'Inquiry not found.',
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

  async updateInquiryFollowUp(req, res, next) {
    try {
      const inquiry = await updateFollowUpSchedule({
        Model: InquiryModel,
        id: req.params.id,
        nextFollowUpAt: req.validatedBody.nextFollowUpAt,
        followUpNote: req.validatedBody.followUpNote,
        notFoundMessage: 'Inquiry not found.',
      });

      return res.status(200).json({
        success: true,
        message: 'Follow-up schedule updated.',
        data: { inquiry },
      });
    } catch (err) {
      return next(err);
    }
  },

  async deleteInquiry(req, res, next) {
    try {
      const result = await InquiryModel.deleteOne({ _id: req.params.id });
      if (result.deletedCount === 0) {
        return next(new AppError(404, 'NOT_FOUND', 'Inquiry not found.'));
      }

      console.info(
        `[audit] Admin ${req.admin.id} permanently deleted inquiry ${req.params.id}`
      );

      return res.status(200).json({
        success: true,
        message: 'Inquiry permanently deleted.',
      });
    } catch (err) {
      return next(err);
    }
  },
});

export const {
  createInquiry,
  listInquiries,
  getInquiryById,
  updateInquiryStatus,
  addInquiryNote,
  updateInquiryFollowUp,
  deleteInquiry,
} = createInquiryController();
