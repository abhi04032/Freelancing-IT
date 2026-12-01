import { getDashboardStats } from '../services/statsService.js';

export const createAdminController = ({
  fetchDashboardStats = getDashboardStats,
} = {}) => ({
  async getStats(_req, res, next) {
    try {
      const stats = await fetchDashboardStats();
      return res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (err) {
      return next(err);
    }
  },
});

export const { getStats } = createAdminController();
