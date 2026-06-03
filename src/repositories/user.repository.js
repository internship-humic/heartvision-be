const { User, DoctorProfile } = require('../models');

class UserRepository {
  /**
   * Find a user by ID. Includes DoctorProfile if the user is a doctor.
   * @param {number} id
   * @returns {Promise<User|null>}
   */
  async findById(id) {
    const user = await User.findByPk(id, {
      include: [
        {
          model: DoctorProfile,
          as: 'doctorProfile',
          required: false,
        },
      ],
    });
    return user;
  }

  /**
   * Find a user by email address.
   * @param {string} email
   * @returns {Promise<User|null>}
   */
  async findByEmail(email) {
    const user = await User.findOne({ where: { email } });
    return user;
  }

  /**
   * Create a new user record.
   * @param {object} userData
   * @returns {Promise<User>}
   */
  async create(userData) {
    const user = await User.create(userData);
    return user;
  }

  /**
   * Update a user by ID.
   * @param {number} id
   * @param {object} data
   * @returns {Promise<User>}
   */
  async update(id, data) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.update(data);
    return user;
  }

  /**
   * Find all users with pagination.
   * @param {object} options
   * @param {number} options.page
   * @param {number} options.limit
   * @returns {Promise<{ users: User[], total: number, totalPages: number }>}
   */
  async findAll({ page = 1, limit = 10 } = {}) {
    const offset = (page - 1) * limit;

    const { count: total, rows: users } = await User.findAndCountAll({
      limit,
      offset,
      order: [['created_at', 'DESC']],
    });

    const totalPages = Math.ceil(total / limit);

    return { users, total, totalPages };
  }
}

module.exports = new UserRepository();
