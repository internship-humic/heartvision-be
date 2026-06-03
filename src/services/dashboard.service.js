const ApiError = require('../utils/apiError');
const { ROLES } = require('../utils/constants');
const dashboardRepository = require('../repositories/dashboard.repository');

class DashboardService {
  /**
   * Get patient dashboard stats.
   * @param {string} patientId
   * @returns {Promise<object>}
   */
  async getPatientDashboard(patientId) {
    return dashboardRepository.getPatientStats(patientId);
  }

  /**
   * Get doctor dashboard stats.
   * @param {string} doctorId - User ID of the doctor
   * @returns {Promise<object>}
   */
  async getDoctorDashboard(doctorId) {
    return dashboardRepository.getDoctorStats(doctorId);
  }
}

module.exports = new DashboardService();
