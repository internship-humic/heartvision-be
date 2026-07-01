const doctorService = require('../services/doctor.service');
const ApiResponse = require('../utils/apiResponse');

class DoctorController {
  /**
   * Get all doctors with optional search and pagination.
   * GET /api/doctors
   */
  static async getAllDoctors(req, res, next) {
    try {
      const { search, page = 1, limit = 10 } = req.query;

      const result = await doctorService.getAllDoctors({ search, page, limit });

      return ApiResponse.success(
        res,
        { doctors: result.doctors },
        'Doctors retrieved successfully',
        200,
        {
          total: result.total,
          totalPages: result.totalPages,
          page: parseInt(page, 10),
          limit: parseInt(limit, 10),
        }
      );
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get a single doctor by ID.
   * GET /api/doctors/:id
   */
  static async getDoctorById(req, res, next) {
    try {
      const { id } = req.params;

      const doctor = await doctorService.getDoctorById(id);

      return ApiResponse.success(res, { doctor }, 'Doctor retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update the schedule for the authenticated doctor.
   * PUT /api/doctors/schedule
   */
  static async updateSchedule(req, res, next) {
    try {
      const scheduleData = Array.isArray(req.body) ? req.body : [req.body];

      const schedules = await doctorService.updateSchedule(req.user.id, scheduleData);

      return ApiResponse.success(res, { schedules }, 'Schedule updated successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = DoctorController;
