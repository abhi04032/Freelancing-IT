import { Router } from 'express';
import { login, logout, me } from '../controllers/authController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { loginLimiter } from '../middleware/rateLimiters.js';
import { validateBody } from '../middleware/validateRequest.js';
import { loginSchema } from '../validators/authValidator.js';

export const createAuthRoutes = ({
  limiter = loginLimiter,
  authMiddleware = requireAdmin,
} = {}) => {
  const router = Router();

  router.post('/login', limiter, validateBody(loginSchema), login);
  router.post('/logout', logout);
  router.get('/me', authMiddleware, me);

  return router;
};

export default createAuthRoutes();
