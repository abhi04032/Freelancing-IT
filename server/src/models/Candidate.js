import mongoose from 'mongoose';
import {
  ALLOWED_RESUME_MIMES,
  EMPLOYMENT_STATUSES,
  MAX_RESUME_BYTES,
  PIPELINE_STATUSES,
  WORK_AUTHORIZATIONS,
} from '../utils/constants.js';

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

const resumeMetadataSchema = new mongoose.Schema(
  {
    publicId: {
      type: String,
      required: true,
      trim: true,
    },
    resourceType: {
      type: String,
      default: 'raw',
    },
    deliveryType: {
      type: String,
      default: 'authenticated',
    },
    originalFilename: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    mimeType: {
      type: String,
      enum: ALLOWED_RESUME_MIMES,
      required: true,
    },
    fileSizeBytes: {
      type: Number,
      required: true,
      min: 1,
      max: MAX_RESUME_BYTES,
    },
    storageProvider: {
      type: String,
      default: 'cloudinary',
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const candidateSchema = new mongoose.Schema(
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
    currentLocation: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    primaryTechnology: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    secondarySkills: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one secondary skill is required.',
      },
    },
    totalExperience: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    employmentStatus: {
      type: String,
      enum: EMPLOYMENT_STATUSES,
      required: true,
    },
    workAuthorization: {
      type: String,
      enum: [...WORK_AUTHORIZATIONS, ''],
      default: '',
    },
    linkedinUrl: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    resume: {
      type: resumeMetadataSchema,
      required: true,
    },
    message: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },
    consentToReview: {
      type: Boolean,
      required: true,
      validate: {
        validator: (val) => val === true,
        message: 'Consent to review profile is required.',
      },
    },
    consentToShare: {
      type: Boolean,
      default: false,
      required: true,
    },
    consentRecordedAt: {
      type: Date,
      default: Date.now,
      required: true,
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

candidateSchema.index({ status: 1, createdAt: -1 });
candidateSchema.index({ nextFollowUpAt: 1 });
candidateSchema.index({ email: 1 });
candidateSchema.index({
  fullName: 'text',
  email: 'text',
  primaryTechnology: 'text',
  secondarySkills: 'text',
  currentLocation: 'text',
});

const Candidate = mongoose.model('Candidate', candidateSchema);
export default Candidate;
