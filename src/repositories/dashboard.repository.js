const { Prediction, User, DoctorProfile } = require('../models');
const { Op } = require('sequelize');
const { PREDICTION_STATUS } = require('../utils/constants');

class DashboardRepository {
  /**
   * Get patient dashboard statistics.
   * @param {string} patientId
   * @returns {Promise<object>}
   */
  async getPatientStats(patientId) {
    const totalScans = await Prediction.count({
      where: { patient_id: patientId },
    });

    const verifiedResults = await Prediction.count({
      where: { patient_id: patientId, status: PREDICTION_STATUS.VERIFIED },
    });

    const pendingVerification = await Prediction.count({
      where: {
        patient_id: patientId,
        status: { [Op.in]: [PREDICTION_STATUS.WAITING_VERIFICATION, PREDICTION_STATUS.PENDING_DOCTOR, PREDICTION_STATUS.PENDING_NOTES] },
      },
    });

    // Current analysis (latest non-verified)
    const currentAnalysis = await Prediction.findOne({
      where: {
        patient_id: patientId,
        status: { [Op.ne]: PREDICTION_STATUS.VERIFIED },
      },
      order: [['created_at', 'DESC']],
      include: [
        {
          model: User,
          as: 'doctor',
          attributes: ['id', 'full_name'],
          include: [
            {
              model: DoctorProfile,
              as: 'doctorProfile',
              attributes: ['subspecialist', 'profile_photo'],
              required: false,
            },
          ],
        },
      ],
    });

    // Latest verified results (limit 5)
    const latestResults = await Prediction.findAll({
      where: {
        patient_id: patientId,
        status: PREDICTION_STATUS.VERIFIED,
      },
      order: [['verified_at', 'DESC']],
      limit: 5,
      include: [
        {
          model: User,
          as: 'doctor',
          attributes: ['id', 'full_name'],
          include: [
            {
              model: DoctorProfile,
              as: 'doctorProfile',
              attributes: ['subspecialist', 'profile_photo'],
              required: false,
            },
          ],
        },
      ],
    });

    return {
      totalScans,
      verifiedResults,
      pendingVerification,
      currentAnalysis,
      latestResults,
    };
  }

  /**
   * Get doctor dashboard statistics.
   * @param {string} doctorId - User ID of the doctor
   * @returns {Promise<object>}
   */
  async getDoctorStats(doctorId) {
    const totalVerified = await Prediction.count({
      where: { doctor_id: doctorId, status: PREDICTION_STATUS.VERIFIED },
    });

    const pendingVerification = await Prediction.count({
      where: { doctor_id: doctorId, status: PREDICTION_STATUS.WAITING_VERIFICATION },
    });

    const totalAssigned = await Prediction.count({
      where: { doctor_id: doctorId },
    });

    // AI success rate = verified scans where ai_accuracy_confirmed is true
    const aiAccurateCount = await Prediction.count({
      where: {
        doctor_id: doctorId,
        status: PREDICTION_STATUS.VERIFIED,
        ai_accuracy_confirmed: true,
      },
    });

    const aiSuccessRate = totalVerified > 0
      ? Math.round((aiAccurateCount / totalVerified) * 100)
      : 0;

    // Active (distinct) patients
    const activePatients = await Prediction.count({
      where: { doctor_id: doctorId },
      distinct: true,
      col: 'patient_id',
    });

    // Diagnostic findings (prediction label distribution)
    const allPredictions = await Prediction.findAll({
      where: { doctor_id: doctorId },
      attributes: ['prediction_label'],
    });

    const diagnosticFindings = {
      normal: 0,
      borderline: 0,
      attentionRequired: 0,
    };

    allPredictions.forEach((p) => {
      if (p.prediction_label === 'Normal') diagnosticFindings.normal++;
      else if (p.prediction_label === 'Borderline') diagnosticFindings.borderline++;
      else if (p.prediction_label === 'Attention Required') diagnosticFindings.attentionRequired++;
    });

    // Scan volume trends (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const recentPredictions = await Prediction.findAll({
      where: {
        doctor_id: doctorId,
        created_at: { [Op.gte]: sixMonthsAgo },
      },
      attributes: ['created_at'],
      order: [['created_at', 'ASC']],
    });

    const scanVolumeTrends = {};
    recentPredictions.forEach((p) => {
      const rawDate = p.getDataValue('created_at') || p.createdAt;
      const date = new Date(rawDate);
      if (!isNaN(date.getTime())) {
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        scanVolumeTrends[key] = (scanVolumeTrends[key] || 0) + 1;
      }
    });

    return {
      totalScansVerified: totalVerified,
      pendingVerification,
      aiSuccessRate,
      activePatients,
      diagnosticFindings,
      scanVolumeTrends: Object.entries(scanVolumeTrends).map(([month, count]) => ({
        month,
        count,
      })),
    };
  }
}

module.exports = new DashboardRepository();
