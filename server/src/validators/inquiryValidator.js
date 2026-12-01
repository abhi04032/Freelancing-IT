import { z } from 'zod';
import { CORE_SERVICES } from '../utils/constants.js';
import { stripControlChars } from '../utils/sanitize.js';

const phoneRegex = /^[+]?[\d\s().-]{7,25}$/;

export const createInquirySchema = z
  .object({
    fullName: z
      .string({ required_error: 'Full Name is required.' })
      .transform(stripControlChars)
      .pipe(
        z
          .string()
          .min(2, 'Full Name must be at least 2 characters.')
          .max(100, 'Full Name must be 100 characters or fewer.')
      ),
    email: z
      .string({ required_error: 'Email is required.' })
      .trim()
      .toLowerCase()
      .email('Valid email address is required.')
      .max(150, 'Email must be 150 characters or fewer.'),
    phone: z
      .string({ required_error: 'Phone number is required.' })
      .trim()
      .max(25, 'Phone number must be 25 characters or fewer.')
      .refine((val) => {
        if (!phoneRegex.test(val)) return false;
        const digits = val.replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 15;
      }, 'Valid phone number (10–15 digits) is required.'),
    experience: z
      .string({ required_error: 'Experience is required.' })
      .transform(stripControlChars)
      .pipe(
        z
          .string()
          .min(1, 'Experience is required.')
          .max(100, 'Experience must be 100 characters or fewer.')
      ),
    serviceRequired: z.enum(CORE_SERVICES, {
      errorMap: () => ({ message: 'Please select a valid service.' }),
    }),
    message: z
      .string({ required_error: 'Message is required.' })
      .transform(stripControlChars)
      .pipe(
        z
          .string()
          .min(10, 'Message must be at least 10 characters.')
          .max(2000, 'Message must be 2000 characters or fewer.')
      ),
    website: z
      .string()
      .optional()
      .refine((val) => !val || val.trim() === '', 'Spam check failed.'),
  })
  .strict();
