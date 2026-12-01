import { AppError } from '../utils/AppError.js';
import { escapeRegex } from '../utils/sanitize.js';

export const buildSortOption = (sort) => {
  if (sort === 'oldest') return { createdAt: 1 };
  if (sort === 'followUp') return { nextFollowUpAt: 1, createdAt: -1 };
  return { createdAt: -1 };
};

export const buildSearchClause = (search, fields) => {
  if (!search) return null;
  const safePattern = new RegExp(escapeRegex(search), 'i');
  return {
    $or: fields.map((field) => ({ [field]: safePattern })),
  };
};

export const paginateQuery = async ({
  Model,
  filter = {},
  sort = { createdAt: -1 },
  page = 1,
  limit = 20,
  projection = null,
  transformItem = (item) => item,
}) => {
  const skip = (page - 1) * limit;

  const [rawItems, total] = await Promise.all([
    Model.find(filter, projection).sort(sort).skip(skip).limit(limit).lean(),
    Model.countDocuments(filter),
  ]);

  return {
    items: rawItems.map(transformItem),
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
};

export const transitionDocumentStatus = async ({
  Model,
  id,
  status,
  adminId,
  notFoundMessage,
  transform = (doc) => doc,
}) => {
  const doc = await Model.findById(id);
  if (!doc) {
    throw new AppError(404, 'NOT_FOUND', notFoundMessage);
  }

  doc.status = status;
  doc.statusHistory.push({
    status,
    changedBy: adminId,
    changedAt: new Date(),
  });

  await doc.save();
  return transform(doc.toObject());
};

export const appendInternalNote = async ({
  Model,
  id,
  note,
  admin,
  notFoundMessage,
}) => {
  const doc = await Model.findById(id);
  if (!doc) {
    throw new AppError(404, 'NOT_FOUND', notFoundMessage);
  }

  doc.internalNotes.push({
    note,
    createdBy: admin.id,
    createdByName: admin.name,
    createdAt: new Date(),
  });

  await doc.save();
  return doc.internalNotes;
};

export const updateFollowUpSchedule = async ({
  Model,
  id,
  nextFollowUpAt,
  followUpNote,
  notFoundMessage,
  transform = (doc) => doc,
}) => {
  const doc = await Model.findById(id);
  if (!doc) {
    throw new AppError(404, 'NOT_FOUND', notFoundMessage);
  }

  doc.nextFollowUpAt = nextFollowUpAt;
  doc.followUpNote = nextFollowUpAt ? followUpNote : '';

  await doc.save();
  return transform(doc.toObject());
};
