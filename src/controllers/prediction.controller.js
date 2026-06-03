const predictionService = require('../services/prediction.service');
const ApiResponse = require('../utils/apiResponse');

class PredictionController {
  /**
   * Upload X-ray image and run AI analysis.
   * POST /api/predictions/upload
   */
  static async upload(req, res, next) {
    try {
      if (!req.file) {
        return ApiResponse.error(res, 'X-ray image is required', 400);
      }

      const imagePath = req.file.path;
      const prediction = await predictionService.uploadXray(req.user.id, imagePath);

      return ApiResponse.created(res, { prediction }, 'X-ray uploaded and analyzed successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get all predictions for the authenticated patient.
   * GET /api/predictions
   */
  static async getAll(req, res, next) {
    try {
      const { status, page = 1, limit = 10 } = req.query;

      const result = await predictionService.getPatientPredictions(req.user.id, {
        status,
        page,
        limit,
      });

      return ApiResponse.success(
        res,
        { predictions: result.predictions },
        'Predictions retrieved successfully',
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
   * Get prediction detail by ID.
   * GET /api/predictions/:id
   */
  static async getById(req, res, next) {
    try {
      const prediction = await predictionService.getPredictionById(
        req.params.id,
        req.user.id,
        req.user.role
      );

      return ApiResponse.success(res, { prediction }, 'Prediction retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Select a doctor for a prediction (Step 3).
   * PUT /api/predictions/:id/select-doctor
   */
  static async selectDoctor(req, res, next) {
    try {
      const { doctorId } = req.body;

      const prediction = await predictionService.selectDoctor(
        req.params.id,
        req.user.id,
        doctorId
      );

      return ApiResponse.success(res, { prediction }, 'Doctor selected successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Add patient notes to a prediction (Step 4).
   * PUT /api/predictions/:id/notes
   */
  static async addNotes(req, res, next) {
    try {
      const { notes } = req.body;

      const prediction = await predictionService.addPatientNotes(
        req.params.id,
        req.user.id,
        notes
      );

      return ApiResponse.success(res, { prediction }, 'Notes added successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete a prediction.
   * DELETE /api/predictions/:id
   */
  static async delete(req, res, next) {
    try {
      await predictionService.deletePrediction(req.params.id, req.user.id);

      return ApiResponse.success(res, null, 'Prediction deleted successfully');
    } catch (error) {
      next(error);
    }
  }
}

module.exports = PredictionController;
