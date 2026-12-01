import { z } from 'zod';
import {
  CORE_SERVICES,
  EMPLOYMENT_STATUSES,
  PIPELINE_STATUSES,
} from '../utils/constants.js';
import { stripControlChars } from '../utils/sanitize.js';

const paginationFields = {
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z
    .string()
    .transform(stripControlChars)
    .pipe(z.string().max(150))
    .optional()
    .default(''),
  sort: z.enum(['newest', 'oldest', 'followUp']).optional().default('newest'),
};

export const candidateQuerySchema = z
  .object({
    ...paginationFields,
    status: z.enum(PIPELINE_STATUSES).optional(),
    consentToShare: z.enum(['true', 'false']).optional(),
    employmentStatus: z.enum(EMPLOYMENT_STATUSES).optional(),
  })
  .strict();

export const inquiryQuerySchema = z
  .object({
    ...paginationFields,
    status: z.enum(PIPELINE_STATUSES).optional(),
    serviceRequired: z.enum(CORE_SERVICES).optional(),
  })
  .strict();

export const updateStatusSchema = z
  .object({
    status: z.enum(PIPELINE_STATUSES, {
      errorMap: () => ({ message: 'Invalid pipeline status value.' }),
    }),
  })
  .strict();

export const addNoteSchema = z
  .object({
    note: z
      .string({ required_error: 'Note text is required.' })
      .transform(stripControlChars)
      .pipe(
        z
          .string()
          .min(1, 'Note cannot be empty.')
          .max(2000, 'Note must be 2000 characters or fewer.')
      ),
  })
  .strict();

export const updateFollowUpSchema = z
  .object({
    nextFollowUpAt: z
      .union([
        z.null(),
        z.literal(''),
        z
          .string()
          .refine(
            (val) => !Number.isNaN(Date.parse(val)),
            'nextFollowUpAt must be a valid ISO date/time string or null.'
          ),
      ])
      .transform((val) => (val ? new Date(val) : null)),
    followUpNote: z
      .string()
      .transform(stripControlChars)
      .pipe(z.string().max(500, 'Follow-up note must be 500 characters or fewer.'))
      .optional()
      .default(''),
  })
  .strict();
