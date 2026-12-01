import mongoose from 'mongoose';
import { CORE_SERVICES, PIPELINE_STATUSES } from '../utils/constants.js';

const statusHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: PIPELINE_STATUSES,
      required: true,
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      default: null,
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const internalNoteSchema = new mongoose.Schema(
  {
    note: {
      type: String,
      required: true,
      trim: true,
      maxlength: 2000,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin',
      required: true,
    },
    createdByName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: true }
);

const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxlength: 150,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 25,
    },
    experience: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    serviceRequired: {
      type: String,
      enum: CORE_SERVICES,
      required: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000,
    },
    status: {
      type: String,
      enum: PIPELINE_STATUSES,
      default: 'New',
      required: true,
    },
    statusHistory: {
      type: [statusHistorySchema],
      default: () => [{ status: 'New', changedBy: null, changedAt: new Date() }],
    },
    internalNotes: {
      type: [internalNoteSchema],
      default: [],
    },
    nextFollowUpAt: {
      type: Date,
      default: null,
    },
    followUpNote: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

inquirySchema.index({ status: 1, createdAt: -1 });
inquirySchema.index({ serviceRequired: 1, createdAt: -1 });
inquirySchema.index({ nextFollowUpAt: 1 });
inquirySchema.index({
  fullName: 'text',
  email: 'text',
  phone: 'text',
  message: 'text',
});

const Inquiry = mongoose.model('Inquiry', inquirySchema);
export default Inquiry;
