const dashboardService = require('../services/dashboard.service');
const ApiResponse = require('../utils/apiResponse');

class DashboardController {
  /**
   * Get patient dashboard stats.
   * GET /api/dashboard/patient
   */
  static async getPatientDashboard(req, res, next) {
    try {
      const stats = await dashboardService.getPatientDashboard(req.user.id);

      return ApiResponse.success(res, { dashboard: stats }, 'Patient dashboard retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get doctor dashboard stats.
   * GET /api/dashboard/doctor
   */
  static async getDoctorDashboard(req, res, next) {
    try {
      const stats = await dashboardService.getDoctorDashboard(req.user.id);

      return ApiResponse.success(res, { dashboard: stats }, 'Doctor dashboard retrieved successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = DashboardController;
