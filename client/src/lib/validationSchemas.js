import { z } from 'zod';

export const candidateFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full Name must be at least 2 characters.')
    .max(100, 'Full Name must be 100 characters or fewer.')
    .regex(
      /^[a-zA-Z][a-zA-Z\s'.-]{1,99}$/,
      'Full Name may only contain letters, spaces, hyphens, apostrophes, and periods.'
    ),
  email: z.string().trim().email('Please enter a valid email address.').max(150),
  phone: z
    .string()
    .trim()
    .max(25)
    .refine((val) => {
      const digits = val.replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 15;
    }, 'Please enter a valid phone number (10–15 digits).'),
  currentLocation: z
    .string()
    .trim()
    .min(2, 'Current Location (City, State) is required.')
    .max(120),
  primaryTechnology: z
    .string()
    .trim()
    .min(2, 'Please select or enter your Primary Technology.')
    .max(100),
  secondarySkills: z
    .string()
    .trim()
    .min(2, 'Please enter at least one secondary skill.')
    .max(500),
  totalExperience: z
    .string()
    .trim()
    .min(1, 'Please select your Total Experience.'),
  employmentStatus: z
    .string()
    .trim()
    .min(1, 'Please select your Employment Status.'),
  workAuthorization: z.string().optional().default(''),
  linkedinUrl: z
    .string()
    .trim()
    .optional()
    .default('')
    .refine(
      (val) => !val || /^https:\/\/(www\.)?linkedin\.com\/.+/i.test(val),
      'LinkedIn URL must start with https://linkedin.com/... or https://www.linkedin.com/...'
    ),
  message: z.string().max(2000).optional().default(''),
  consentToReview: z
    .boolean()
    .refine(
      (val) => val === true,
      'You must consent to profile review before submitting.'
    ),
  consentToShare: z.boolean().default(false),
});

export const inquiryFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full Name must be at least 2 characters.')
    .max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(150),
  phone: z
    .string()
    .trim()
    .max(25)
    .refine((val) => {
      const digits = val.replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 15;
    }, 'Please enter a valid phone number (10–15 digits).'),
  experience: z
    .string()
    .trim()
    .min(1, 'Please select your experience level.'),
  serviceRequired: z
    .string()
    .trim()
    .min(1, 'Please select the service you are inquiring about.'),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(2000, 'Message must be 2000 characters or fewer.'),
});
