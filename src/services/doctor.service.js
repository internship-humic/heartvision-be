const ApiError = require('../utils/apiError');
const doctorRepository = require('../repositories/doctor.repository');

class DoctorService {
  /**
   * Get all doctors with optional search and pagination.
   * @param {object} params
   * @param {string} [params.search]
   * @param {number} [params.page]
   * @param {number} [params.limit]
   * @returns {Promise<{ doctors: object[], total: number, totalPages: number }>}
   */
  async getAllDoctors({ search, page = 1, limit = 10 } = {}) {
    const result = await doctorRepository.findAll({
      search,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
    });

    return result;
  }

  /**
   * Get a single doctor by ID, with schedule details.
   * @param {number} id
   * @returns {Promise<object>}
   */
  async getDoctorById(id) {
    const doctor = await doctorRepository.findById(id);
    if (!doctor) {
      throw ApiError.notFound('Doctor not found');
    }

    return doctor;
  }

  /**
   * Update the schedule for a doctor identified by their user ID.
   * @param {number} userId
   * @param {Array<object>} scheduleData
   * @returns {Promise<object[]>}
   */
  async updateSchedule(userId, scheduleData) {
    const doctorProfile = await doctorRepository.findByUserId(userId);
    if (!doctorProfile) {
      throw ApiError.notFound('Doctor profile not found');
    }

    const schedules = await doctorRepository.updateSchedule(
      doctorProfile.id,
      scheduleData
    );

    return schedules;
  }
}

module.exports = new DoctorService();
