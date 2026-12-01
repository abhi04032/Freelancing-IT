import Candidate from '../models/Candidate.js';
import Inquiry from '../models/Inquiry.js';
import { PIPELINE_STATUSES } from '../utils/constants.js';

const mapStatusCounts = (rows) => {
  const counts = Object.fromEntries(PIPELINE_STATUSES.map((s) => [s, 0]));
  let total = 0;

  for (const row of rows) {
    if (row?._id && Object.hasOwn(counts, row._id)) {
      counts[row._id] = row.count;
    }
    total += row?.count || 0;
  }

  return { total, counts };
};

export const sanitizeCandidateSummary = (candidate) => {
  if (!candidate) return null;
  const { resume, ...rest } = candidate;
  return {
    ...rest,
    resume: resume
      ? {
          originalFilename: resume.originalFilename,
          mimeType: resume.mimeType,
          fileSizeBytes: resume.fileSizeBytes,
          storageProvider: resume.storageProvider,
          uploadedAt: resume.uploadedAt,
        }
      : null,
  };
};

export const getDashboardStats = async ({
  CandidateModel = Candidate,
  InquiryModel = Inquiry,
  now = new Date(),
} = {}) => {
  const overdueFilter = {
    nextFollowUpAt: { $ne: null, $lt: now },
    status: { $ne: 'Closed' },
  };

  const [
    candidateAgg,
    inquiryAgg,
    overdueCandidates,
    overdueInquiries,
    recentCandidatesRaw,
    recentInquiries,
  ] = await Promise.all([
    CandidateModel.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    InquiryModel.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    CandidateModel.countDocuments(overdueFilter),
    InquiryModel.countDocuments(overdueFilter),
    CandidateModel.find({})
      .sort({ createdAt: -1 })
      .limit(5)
      .select('-resume.publicId')
      .lean(),
    InquiryModel.find({}).sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  const candidates = mapStatusCounts(candidateAgg);
  const inquiries = mapStatusCounts(inquiryAgg);

  return {
    totalCandidates: candidates.total,
    totalInquiries: inquiries.total,
    newInquiries: inquiries.counts.New,
    newCandidates: candidates.counts.New,
    profilesUnderReview: candidates.counts['Under Review'],
    assistanceInProgress: candidates.counts['Assistance in Progress'],
    overdueFollowUps: overdueCandidates + overdueInquiries,
    candidateStatusCounts: candidates.counts,
    inquiryStatusCounts: inquiries.counts,
    recentCandidates: recentCandidatesRaw.map(sanitizeCandidateSummary),
    recentInquiries,
  };
};
