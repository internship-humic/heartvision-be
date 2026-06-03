const { RefreshToken, User } = require('../models');
const { Op } = require('sequelize');

class RefreshTokenRepository {
  /**
   * Create a new refresh token record.
   * @param {object} params
   * @param {number} params.userId
   * @param {string} params.token
   * @param {Date} params.expiresAt
   * @returns {Promise<RefreshToken>}
   */
  async create({ userId, token, expiresAt }) {
    const refreshToken = await RefreshToken.create({
      user_id: userId,
      token,
      expires_at: expiresAt,
    });
    return refreshToken;
  }

  /**
   * Find a refresh token by its token string, including the associated user.
   * @param {string} token
   * @returns {Promise<RefreshToken|null>}
   */
  async findByToken(token) {
    const refreshToken = await RefreshToken.findOne({
      where: { token },
      include: [
        {
          model: User,
          as: 'user',
        },
      ],
    });
    return refreshToken;
  }

  /**
   * Revoke a refresh token by setting is_revoked to true.
   * @param {string} token
   * @returns {Promise<number>} Number of affected rows
   */
  async revokeByToken(token) {
    const [affectedRows] = await RefreshToken.update(
      { is_revoked: true },
      { where: { token } }
    );
    return affectedRows;
  }

  /**
   * Revoke all refresh tokens belonging to a user.
   * @param {number} userId
   * @returns {Promise<number>} Number of affected rows
   */
  async revokeAllByUserId(userId) {
    const [affectedRows] = await RefreshToken.update(
      { is_revoked: true },
      { where: { user_id: userId } }
    );
    return affectedRows;
  }

  /**
   * Delete all expired refresh tokens.
   * @returns {Promise<number>} Number of deleted rows
   */
  async deleteExpired() {
    const deletedRows = await RefreshToken.destroy({
      where: {
        expires_at: { [Op.lt]: new Date() },
      },
    });
    return deletedRows;
  }
}

module.exports = new RefreshTokenRepository();
