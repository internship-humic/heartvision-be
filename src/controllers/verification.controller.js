const verificationService = require('../services/verification.service');
const ApiResponse = require('../utils/apiResponse');

class VerificationController {
  /**
   * Get verification queue for the authenticated doctor.
   * GET /api/verifications/queue
   */
  static async getQueue(req, res, next) {
    try {
      const { status = 'all', page = 1, limit = 10 } = req.query;

      const result = await verificationService.getQueue(req.user.id, {
        status,
        page,
        limit,
      });

      return ApiResponse.success(
        res,
        { predictions: result.predictions },
        'Verification queue retrieved successfully',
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
   * Get all patient history for the authenticated doctor.
   * GET /api/verifications/history
   */
  static async getHistory(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;

      const result = await verificationService.getHistory(req.user.id, {
        page,
        limit,
      });

      return ApiResponse.success(
        res,
        { predictions: result.predictions },
        'Patient history retrieved successfully',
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
   * Get verification detail.
   * GET /api/verifications/:id
   */
  static async getDetail(req, res, next) {
    try {
      const prediction = await verificationService.getDetail(
        req.params.id,
        req.user.id
      );

      return ApiResponse.success(res, { prediction }, 'Verification detail retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Verify (approve) a prediction with clinical notes.
   * PUT /api/verifications/:id/verify
   */
  static async verify(req, res, next) {
    try {
      const { doctorNotes, doctorAssessment, aiAccuracyConfirmed, ecgRequired } = req.body;

      const prediction = await verificationService.verify(
        req.params.id,
        req.user.id,
        { doctorNotes, doctorAssessment, aiAccuracyConfirmed, ecgRequired }
      );

      return ApiResponse.success(res, { prediction }, 'Prediction verified successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = VerificationController;
