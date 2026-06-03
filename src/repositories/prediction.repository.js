const { Prediction, User, DoctorProfile } = require('../models');
const { Op } = require('sequelize');

class PredictionRepository {
  /**
   * Create a new prediction record.
   * @param {object} data
   * @returns {Promise<Prediction>}
   */
  async create(data) {
    const prediction = await Prediction.create(data);
    return prediction;
  }

  /**
   * Find a prediction by ID with patient and doctor info.
   * @param {string} id
   * @returns {Promise<Prediction|null>}
   */
  async findById(id) {
    const prediction = await Prediction.findByPk(id, {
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
   * Find all predictions for a patient with optional status filter and pagination.
   * @param {object} options
   * @param {string} options.patientId
   * @param {string} [options.status]
   * @param {number} [options.page]
   * @param {number} [options.limit]
   * @returns {Promise<{ predictions: Prediction[], total: number, totalPages: number }>}
   */
  async findByPatientId({ patientId, status, page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;
    const whereClause = { patient_id: patientId };

    if (status) {
      whereClause.status = status;
    }

    const { count: total, rows: predictions } = await Prediction.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'doctor',
          attributes: ['id', 'full_name', 'email'],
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
      limit,
      offset,
      order: [['created_at', 'DESC']],
    });

    const totalPages = Math.ceil(total / limit);
    return { predictions, total, totalPages };
  }

  /**
   * Update a prediction by ID.
   * @param {string} id
   * @param {object} data
   * @returns {Promise<Prediction|null>}
   */
  async update(id, data) {
    const prediction = await Prediction.findByPk(id);
    if (!prediction) return null;
    await prediction.update(data);
    return prediction;
  }

  /**
   * Delete a prediction by ID.
   * @param {string} id
   * @returns {Promise<boolean>}
   */
  async delete(id) {
    const deleted = await Prediction.destroy({ where: { id } });
    return deleted > 0;
  }

  /**
   * Count predictions by patient and optional status.
   * @param {string} patientId
   * @param {string} [status]
   * @returns {Promise<number>}
   */
  async countByPatient(patientId, status = null) {
    const whereClause = { patient_id: patientId };
    if (status) whereClause.status = status;
    return Prediction.count({ where: whereClause });
  }

  /**
   * Get the latest prediction for a patient.
   * @param {string} patientId
   * @returns {Promise<Prediction|null>}
   */
  async findLatestByPatient(patientId) {
    return Prediction.findOne({
      where: { patient_id: patientId },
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
  }
}

module.exports = new PredictionRepository();
