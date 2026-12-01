import { z } from 'zod';
import {
  EMPLOYMENT_STATUSES,
  WORK_AUTHORIZATIONS,
} from '../utils/constants.js';
import { normalizeSkillsList, stripControlChars } from '../utils/sanitize.js';

const nameRegex = /^[a-zA-Z][a-zA-Z\s'.-]{1,99}$/;
const phoneRegex = /^[+]?[\d\s().-]{7,25}$/;
const linkedinRegex = /^https:\/\/(www\.)?linkedin\.com\/.+/i;

const parseBoolean = (val) => {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') {
    const lower = val.trim().toLowerCase();
    if (lower === 'true' || lower === '1' || lower === 'on') return true;
    if (lower === 'false' || lower === '0' || lower === '') return false;
  }
  return val;
};

export const createCandidateSchema = z
  .object({
    fullName: z
      .string({ required_error: 'Full Name is required.' })
      .transform(stripControlChars)
      .pipe(
        z
          .string()
          .min(2, 'Full Name must be at least 2 characters.')
          .max(100, 'Full Name must be 100 characters or fewer.')
          .regex(
            nameRegex,
            'Full Name may only contain letters, spaces, hyphens, apostrophes, and periods.'
          )
      ),
    email: z
      .string({ required_error: 'Email is required.' })
      .trim()
      .toLowerCase()
      .email('Valid email address is required.')
      .max(150, 'Email must be 150 characters or fewer.'),
    phone: z
      .string({ required_error: 'Phone Number is required.' })
      .trim()
      .max(25, 'Phone Number must be 25 characters or fewer.')
      .refine((val) => {
        if (!phoneRegex.test(val)) return false;
        const digits = val.replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 15;
      }, 'Valid phone number (10–15 digits) is required.'),
    currentLocation: z
      .string({ required_error: 'Current Location is required.' })
      .transform(stripControlChars)
      .pipe(
        z
          .string()
          .min(2, 'Current Location must be at least 2 characters.')
          .max(120, 'Current Location must be 120 characters or fewer.')
      ),
    primaryTechnology: z
      .string({ required_error: 'Primary Technology is required.' })
      .transform(stripControlChars)
      .pipe(
        z
          .string()
          .min(2, 'Primary Technology must be at least 2 characters.')
          .max(100, 'Primary Technology must be 100 characters or fewer.')
      ),
    secondarySkills: z
      .union([z.string(), z.array(z.string())], {
        required_error: 'Secondary Skills are required.',
      })
      .transform((val) => normalizeSkillsList(val))
      .refine(
        (arr) => arr.length >= 1,
        'At least one secondary skill is required.'
      )
      .refine(
        (arr) => arr.join(', ').length <= 500,
        'Secondary Skills must be 500 characters or fewer.'
      ),
    totalExperience: z
      .union([z.string(), z.number()], {
        required_error: 'Total Experience is required.',
      })
      .transform((val) => stripControlChars(String(val)))
      .refine(
        (val) => val.length >= 1 && val.length <= 50,
        'Total Experience is required (max 50 characters).'
      ),
    employmentStatus: z.enum(EMPLOYMENT_STATUSES, {
      errorMap: () => ({ message: 'Please select a valid Employment Status.' }),
    }),
    workAuthorization: z
      .union([z.enum(WORK_AUTHORIZATIONS), z.literal('')])
      .optional()
      .default(''),
    linkedinUrl: z
      .string()
      .trim()
      .max(300, 'LinkedIn URL must be 300 characters or fewer.')
      .optional()
      .default('')
      .refine(
        (val) => !val || linkedinRegex.test(val),
        'LinkedIn Profile must be a valid https://linkedin.com/... URL.'
      ),
    message: z
      .string()
      .transform(stripControlChars)
      .pipe(z.string().max(2000, 'Additional Message must be 2000 characters or fewer.'))
      .optional()
      .default(''),
    consentToReview: z
      .preprocess(parseBoolean, z.boolean())
      .refine(
        (val) => val === true,
        'You must consent to profile review before submitting.'
      ),
    consentToShare: z
      .preprocess(parseBoolean, z.boolean())
      .optional()
      .default(false),
    website: z
      .string()
      .optional()
      .refine((val) => !val || val.trim() === '', 'Spam check failed.'),
  })
  .strict();
