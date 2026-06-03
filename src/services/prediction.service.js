const ApiError = require('../utils/apiError');
const { PREDICTION_STATUS } = require('../utils/constants');
const { generateScanCode, generateRefCode } = require('../utils/codeGenerator');
const predictionRepository = require('../repositories/prediction.repository');
const aiService = require('./ai.service');

class PredictionService {
  /**
   * Upload an X-ray and get AI prediction.
   * Step 1: Patient uploads X-ray → AI analyzes → prediction created with status 'pending_doctor'
   *
   * @param {string} patientId
   * @param {string} imagePath
   * @returns {Promise<object>}
   */
  async uploadXray(patientId, imagePath) {
    // Run AI analysis (placeholder)
    const aiResult = await aiService.analyzeXray(imagePath);

    // Generate unique codes
    const scanCode = generateScanCode();
    const refCode = generateRefCode();

    // Create prediction record
    const prediction = await predictionRepository.create({
      patient_id: patientId,
      scan_code: scanCode,
      ref_code: refCode,
      image_path: imagePath,
      prediction_label: aiResult.predictionLabel,
      confidence_score: aiResult.confidenceScore,
      model_version: aiResult.modelVersion,
      ctr_ratio: aiResult.ctrRatio,
      ctr_status: aiResult.ctrStatus,
      heart_size: aiResult.heartSize,
      calcification: aiResult.calcification,
      pleural_effusion: aiResult.pleuralEffusion,
      nodule_detection: aiResult.noduleDetection,
      cardiac_contour: aiResult.cardiacContour,
      lung_field_congestion: aiResult.lungFieldCongestion,
      ai_insight: aiResult.aiInsight,
      status: PREDICTION_STATUS.PENDING_DOCTOR,
    });

    return predictionRepository.findById(prediction.id);
  }

  /**
   * Get all predictions for a patient.
   * @param {string} patientId
   * @param {object} options
   * @param {string} [options.status]
   * @param {number} [options.page]
   * @param {number} [options.limit]
   * @returns {Promise<object>}
   */
  async getPatientPredictions(patientId, { status, page = 1, limit = 10 } = {}) {
    return predictionRepository.findByPatientId({
      patientId,
      status,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
    });
  }

  /**
   * Get prediction detail by ID, validating access.
   * @param {string} predictionId
   * @param {string} userId
   * @param {string} userRole
   * @returns {Promise<object>}
   */
  async getPredictionById(predictionId, userId, userRole) {
    const prediction = await predictionRepository.findById(predictionId);
    if (!prediction) {
      throw ApiError.notFound('Prediction not found');
    }

    // Patients can only view their own predictions
    if (userRole === 'patient' && prediction.patient_id !== userId) {
      throw ApiError.forbidden('You do not have access to this prediction');
    }

    // Doctors can only view predictions assigned to them
    if (userRole === 'doctor' && prediction.doctor_id !== userId) {
      throw ApiError.forbidden('You do not have access to this prediction');
    }

    return prediction;
  }

  /**
   * Step 3: Patient selects a doctor for their prediction.
   * @param {string} predictionId
   * @param {string} patientId
   * @param {string} doctorId
   * @returns {Promise<object>}
   */
  async selectDoctor(predictionId, patientId, doctorId) {
    const prediction = await predictionRepository.findById(predictionId);
    if (!prediction) {
      throw ApiError.notFound('Prediction not found');
    }

    if (prediction.patient_id !== patientId) {
      throw ApiError.forbidden('You do not have access to this prediction');
    }

    if (prediction.status !== PREDICTION_STATUS.PENDING_DOCTOR) {
      throw ApiError.badRequest('Doctor can only be selected when status is pending_doctor');
    }

    const updated = await predictionRepository.update(predictionId, {
      doctor_id: doctorId,
      status: PREDICTION_STATUS.PENDING_NOTES,
    });

    return predictionRepository.findById(updated.id);
  }

  /**
   * Step 4: Patient adds notes to their prediction.
   * @param {string} predictionId
   * @param {string} patientId
   * @param {string} notes
   * @returns {Promise<object>}
   */
  async addPatientNotes(predictionId, patientId, notes) {
    const prediction = await predictionRepository.findById(predictionId);
    if (!prediction) {
      throw ApiError.notFound('Prediction not found');
    }

    if (prediction.patient_id !== patientId) {
      throw ApiError.forbidden('You do not have access to this prediction');
    }

    if (prediction.status !== PREDICTION_STATUS.PENDING_NOTES) {
      throw ApiError.badRequest('Notes can only be added when status is pending_notes');
    }

    const updated = await predictionRepository.update(predictionId, {
      patient_notes: notes,
      status: PREDICTION_STATUS.WAITING_VERIFICATION,
    });

    return predictionRepository.findById(updated.id);
  }

  /**
   * Delete a prediction (patient only, own predictions).
   * @param {string} predictionId
   * @param {string} patientId
   * @returns {Promise<boolean>}
   */
  async deletePrediction(predictionId, patientId) {
    const prediction = await predictionRepository.findById(predictionId);
    if (!prediction) {
      throw ApiError.notFound('Prediction not found');
    }

    if (prediction.patient_id !== patientId) {
      throw ApiError.forbidden('You do not have access to this prediction');
    }

    return predictionRepository.delete(predictionId);
  }
}

module.exports = new PredictionService();
