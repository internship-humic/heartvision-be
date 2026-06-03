const { Prediction, User, DoctorProfile } = require('../models');
const { Op } = require('sequelize');

class VerificationRepository {
  /**
   * Get verification queue for a doctor (pending and waiting_verification).
   * @param {object} options
   * @param {string} options.doctorId
   * @param {string} [options.status] - Filter by status (all, verified, pending)
   * @param {number} [options.page]
   * @param {number} [options.limit]
   * @returns {Promise<{ predictions: Prediction[], total: number, totalPages: number }>}
   */
  async getQueue({ doctorId, status, page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;
    const whereClause = { doctor_id: doctorId };

    if (status === 'verified') {
      whereClause.status = 'verified';
    } else if (status === 'pending') {
      whereClause.status = { [Op.in]: ['waiting_verification'] };
    }
    // 'all' — no status filter beyond doctor_id

    const { count: total, rows: predictions } = await Prediction.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'patient',
          attributes: { exclude: ['password'] },
        },
      ],
      limit,
      offset,
      order: [['created_at', 'DESC']],
    });

    const totalPages = Math.ceil(total / limit);
    return { predictions, total, totalPages };
  }

  /**
   * Get all patient history (all scans) assigned to a doctor.
   * @param {object} options
   * @param {string} options.doctorId
   * @param {number} [options.page]
   * @param {number} [options.limit]
   * @returns {Promise<{ predictions: Prediction[], total: number, totalPages: number }>}
   */
  async getHistory({ doctorId, page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;

    const { count: total, rows: predictions } = await Prediction.findAndCountAll({
      where: { doctor_id: doctorId },
      include: [
        {
          model: User,
          as: 'patient',
          attributes: { exclude: ['password'] },
        },
      ],
      limit,
      offset,
      order: [['created_at', 'DESC']],
    });

    const totalPages = Math.ceil(total / limit);
    return { predictions, total, totalPages };
  }

  /**
   * Get full verification detail for a specific prediction.
   * @param {string} predictionId
   * @returns {Promise<Prediction|null>}
   */
  async getDetail(predictionId) {
    const prediction = await Prediction.findByPk(predictionId, {
      include: [
        {
          model: User,
          as: 'patient',
          attributes: { exclude: ['password'] },
        },
        {
          model: User,
          as: 'doctor',
          attributes: { exclude: ['password'] },
          include: [
            {
              model: DoctorProfile,
              as: 'doctorProfile',
              required: false,
            },
          ],
        },
      ],
    });
    return prediction;
  }

  /**
   * Count predictions assigned to a doctor by status.
   * @param {string} doctorId
   * @param {string} [status]
   * @returns {Promise<number>}
   */
  async countByDoctor(doctorId, status = null) {
    const whereClause = { doctor_id: doctorId };
    if (status) whereClause.status = status;
    return Prediction.count({ where: whereClause });
  }

  /**
   * Count distinct patients for a doctor.
   * @param {string} doctorId
   * @returns {Promise<number>}
   */
  async countDistinctPatients(doctorId) {
    const result = await Prediction.count({
      where: { doctor_id: doctorId },
      distinct: true,
      col: 'patient_id',
    });
    return result;
  }

  /**
   * Count predictions by label for a doctor.
   * @param {string} doctorId
   * @returns {Promise<object>}
   */
  async countByLabel(doctorId) {
    const predictions = await Prediction.findAll({
      where: { doctor_id: doctorId },
      attributes: ['prediction_label'],
    });

    const counts = {
      Normal: 0,
      Borderline: 0,
      'Attention Required': 0,
    };

    predictions.forEach((p) => {
      if (counts[p.prediction_label] !== undefined) {
        counts[p.prediction_label]++;
      }
    });

    return counts;
  }

  /**
   * Get scan volume trends for a doctor (predictions per month, last 6 months).
   * @param {string} doctorId
   * @returns {Promise<Array>}
   */
  async getScanVolumeTrends(doctorId) {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const predictions = await Prediction.findAll({
      where: {
        doctor_id: doctorId,
        created_at: { [Op.gte]: sixMonthsAgo },
      },
      attributes: ['created_at'],
      order: [['created_at', 'ASC']],
    });

    // Group by month
    const monthlyData = {};
    predictions.forEach((p) => {
      const date = new Date(p.created_at);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      monthlyData[key] = (monthlyData[key] || 0) + 1;
    });

    return Object.entries(monthlyData).map(([month, count]) => ({
      month,
      count,
    }));
  }
}

module.exports = new VerificationRepository();
