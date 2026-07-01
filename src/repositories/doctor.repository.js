const { DoctorProfile, DoctorSchedule, User } = require('../models');
const { Op } = require('sequelize');

class DoctorRepository {
  /**
   * Find all doctors with optional search and pagination.
   * Includes associated user (without password) and schedules.
   * @param {object} options
   * @param {string} [options.search]
   * @param {number} [options.page]
   * @param {number} [options.limit]
   * @returns {Promise<{ doctors: DoctorProfile[], total: number, totalPages: number }>}
   */
  async findAll({ search, page = 1, limit = 10 } = {}) {
    const offset = (page - 1) * limit;

    const whereClause = {};
    const userWhereClause = {};

    if (search) {
      whereClause[Op.or] = [
        { subspecialist: { [Op.like]: `%${search}%` } },
      ];
      userWhereClause[Op.or] = [
        { full_name: { [Op.like]: `%${search}%` } },
      ];
    }

    const queryOptions = {
      where: search ? whereClause : undefined,
      include: [
        {
          model: User,
          as: 'user',
          attributes: { exclude: ['password'] },
          ...(search ? { where: userWhereClause, required: false } : {}),
        },
        {
          model: DoctorSchedule,
          as: 'schedules',
          required: false,
        },
      ],
      limit,
      offset,
      order: [['created_at', 'DESC']],
      distinct: true,
    };

    // When searching, we need an OR across doctor fields and user fields
    if (search) {
      delete queryOptions.where;
      queryOptions.where = {};
      queryOptions.include[0].required = false;

      // Use a subquery approach: find doctors where subspecialist matches OR user.full_name matches
      const { count: total, rows: doctors } = await DoctorProfile.findAndCountAll({
        include: [
          {
            model: User,
            as: 'user',
            attributes: { exclude: ['password'] },
          },
          {
            model: DoctorSchedule,
            as: 'schedules',
            required: false,
          },
        ],
        where: {
          [Op.or]: [
            { subspecialist: { [Op.like]: `%${search}%` } },
            { '$user.full_name$': { [Op.like]: `%${search}%` } },
          ],
        },
        limit,
        offset,
        order: [['created_at', 'DESC']],
        distinct: true,
        subQuery: false,
      });

      const totalPages = Math.ceil(total / limit);
      return { doctors, total, totalPages };
    }

    const { count: total, rows: doctors } = await DoctorProfile.findAndCountAll(queryOptions);
    const totalPages = Math.ceil(total / limit);

    return { doctors, total, totalPages };
  }

  /**
   * Find a doctor profile by its primary key, including user and schedules.
   * @param {number} id
   * @returns {Promise<DoctorProfile|null>}
   */
  async findById(id) {
    const doctor = await DoctorProfile.findByPk(id, {
      include: [
        {
          model: User,
          as: 'user',
          attributes: { exclude: ['password'] },
        },
        {
          model: DoctorSchedule,
          as: 'schedules',
        },
      ],
    });
    return doctor;
  }

  /**
   * Find a doctor profile by the associated user ID.
   * @param {number} userId
   * @returns {Promise<DoctorProfile|null>}
   */
  async findByUserId(userId) {
    const doctor = await DoctorProfile.findOne({
      where: { user_id: userId },
      include: [
        {
          model: User,
          as: 'user',
          attributes: { exclude: ['password'] },
        },
        {
          model: DoctorSchedule,
          as: 'schedules',
        },
      ],
    });
    return doctor;
  }

  /**
   * Upsert schedule for a doctor: deletes existing schedules and creates new ones.
   * @param {number} doctorId
   * @param {Array<object>} scheduleData
   * @returns {Promise<DoctorSchedule[]>}
   */
  async updateSchedule(doctorId, scheduleData) {
    // Delete old schedules
    await DoctorSchedule.destroy({ where: { doctor_id: doctorId } });

    // Create new schedules — map camelCase request fields to snake_case model attributes
    const schedules = await DoctorSchedule.bulkCreate(
      scheduleData.map((schedule) => ({
        doctor_id: doctorId,
        start_date: schedule.startDate || schedule.start_date,
        end_date: schedule.endDate || schedule.end_date,
        start_time: schedule.startTime || schedule.start_time,
        end_time: schedule.endTime || schedule.end_time,
      }))
    );

    return schedules;
  }

  /**
   * Update doctor profile fields.
   * @param {number} doctorId
   * @param {object} data
   * @returns {Promise<DoctorProfile>}
   */
  async updateProfile(doctorId, data) {
    const doctor = await DoctorProfile.findByPk(doctorId);
    if (!doctor) return null;
    await doctor.update(data);
    return doctor;
  }

  /**
   * Update the profile photo path for a doctor.
   * @param {number} doctorId
   * @param {string} photoPath
   * @returns {Promise<DoctorProfile>}
   */
  async updateProfilePhoto(doctorId, photoPath) {
    const doctor = await DoctorProfile.findByPk(doctorId);
    if (!doctor) return null;
    await doctor.update({ profile_photo: photoPath });
    return doctor;
  }
}

module.exports = new DoctorRepository();
