const ApiError = require('../utils/apiError');
const { PREDICTION_STATUS } = require('../utils/constants');
const { generateVtsCode } = require('../utils/codeGenerator');
const verificationRepository = require('../repositories/verification.repository');
const predictionRepository = require('../repositories/prediction.repository');

class VerificationService {
  /**
   * Get verification queue for a doctor.
   * @param {string} doctorId - User ID of the doctor
   * @param {object} options
   * @param {string} [options.status] - 'all', 'verified', 'pending'
   * @param {number} [options.page]
   * @param {number} [options.limit]
   * @returns {Promise<object>}
   */
  async getQueue(doctorId, { status = 'all', page = 1, limit = 10 } = {}) {
    return verificationRepository.getQueue({
      doctorId,
      status,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
    });
  }

  /**
   * Get all patient history for a doctor.
   * @param {string} doctorId
   * @param {object} options
   * @param {number} [options.page]
   * @param {number} [options.limit]
   * @returns {Promise<object>}
   */
  async getHistory(doctorId, { page = 1, limit = 10 } = {}) {
    return verificationRepository.getHistory({
      doctorId,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
    });
  }

  /**
   * Get verification detail for a specific prediction.
   * @param {string} predictionId
   * @param {string} doctorId
   * @returns {Promise<object>}
   */
  async getDetail(predictionId, doctorId) {
    const prediction = await verificationRepository.getDetail(predictionId);
    if (!prediction) {
      throw ApiError.notFound('Prediction not found');
    }

    if (prediction.doctor_id !== doctorId) {
      throw ApiError.forbidden('You do not have access to this verification');
    }

    return prediction;
  }

  /**
   * Verify (approve) a prediction with clinical notes.
   * @param {string} predictionId
   * @param {string} doctorId
   * @param {object} data
   * @param {string} data.doctorNotes
   * @param {string} [data.doctorAssessment]
   * @param {boolean} [data.aiAccuracyConfirmed]
   * @param {boolean} [data.ecgRequired]
   * @returns {Promise<object>}
   */
  async verify(predictionId, doctorId, data) {
    const prediction = await verificationRepository.getDetail(predictionId);
    if (!prediction) {
      throw ApiError.notFound('Prediction not found');
    }

    if (prediction.doctor_id !== doctorId) {
      throw ApiError.forbidden('You do not have access to this verification');
    }

    if (prediction.status !== PREDICTION_STATUS.WAITING_VERIFICATION) {
      throw ApiError.badRequest('Only predictions with status waiting_verification can be verified');
    }

    // Generate VTS code for verified result
    const vtsCode = generateVtsCode();

    const updated = await predictionRepository.update(predictionId, {
      doctor_notes: data.doctorNotes,
      doctor_assessment: data.doctorAssessment || null,
      ai_accuracy_confirmed: data.aiAccuracyConfirmed !== undefined ? data.aiAccuracyConfirmed : null,
      ecg_required: data.ecgRequired !== undefined ? data.ecgRequired : null,
      vts_code: vtsCode,
      status: PREDICTION_STATUS.VERIFIED,
      verified_at: new Date(),
    });

    return predictionRepository.findById(updated.id);
  }
}

module.exports = new VerificationService();
