import { z } from 'zod';

export const loginSchema = z
  .object({
    email: z
      .string({ required_error: 'Email is required.' })
      .trim()
      .toLowerCase()
      .email('Valid email address is required.')
      .max(150, 'Email must be 150 characters or fewer.'),
    password: z
      .string({ required_error: 'Password is required.' })
      .min(1, 'Password is required.')
      .max(128, 'Password is too long.'),
  })
  .strict();
