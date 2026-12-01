import mongoose from 'mongoose';
import { AppError } from '../utils/AppError.js';

const formatZodIssues = (issues) =>
  issues.map((issue) => ({
    field: issue.path.length ? issue.path.join('.') : 'request',
    message: issue.message,
  }));

export const validateBody = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return next(
      new AppError(
        400,
        'VALIDATION_ERROR',
        'Please correct the highlighted fields.',
        formatZodIssues(result.error.issues)
      )
    );
  }

  req.validatedBody = result.data;
  return next();
};

export const validateQuery = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.query);
  if (!result.success) {
    return next(
      new AppError(
        400,
        'VALIDATION_ERROR',
        'Invalid query parameters.',
        formatZodIssues(result.error.issues)
      )
    );
  }

  req.validatedQuery = result.data;
  return next();
};

export const validateObjectId =
  (paramName = 'id') =>
  (req, _res, next) => {
    const value = req.params?.[paramName];
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return next(
        new AppError(400, 'INVALID_ID', `Invalid ${paramName} identifier format.`)
      );
    }
    return next();
  };
