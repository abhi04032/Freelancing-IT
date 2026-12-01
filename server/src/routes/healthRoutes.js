import { Router } from 'express';
import { getDbStatus } from '../config/db.js';
import { getEnv } from '../config/env.js';

const router = Router();

router.get('/health', (_req, res) => {
  const { isProduction } = getEnv();
  const dbStatus = getDbStatus();
  const healthy = !isProduction || dbStatus === 'connected';

  res.status(healthy ? 200 : 503).json({
    success: healthy,
    status: healthy ? 'ok' : 'degraded',
    service: 'independent-it-career-support-api',
    database: dbStatus,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

export default router;
