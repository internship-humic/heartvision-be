const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const jwtConfig = require('../config/jwt');
const { DoctorProfile } = require('../models');
const { generateDoctorId } = require('../utils/codeGenerator');
const ApiError = require('../utils/apiError');
const { ROLES } = require('../utils/constants');
const userRepository = require('../repositories/user.repository');
const refreshTokenRepository = require('../repositories/refreshToken.repository');

class AuthService {
  /**
   * Generate access and refresh JWT tokens for a user.
   * @param {object} user - User model instance
   * @returns {{ accessToken: string, refreshToken: string }}
   */
  generateTokens(user) {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = jwt.sign(payload, jwtConfig.accessSecret, {
      expiresIn: jwtConfig.accessExpiry,
    });

    const refreshToken = jwt.sign(payload, jwtConfig.refreshSecret, {
      expiresIn: jwtConfig.refreshExpiry,
    });

    return { accessToken, refreshToken };
  }

  /**
   * Register a new user. If role is doctor, also creates a DoctorProfile.
   * @param {object} params
   * @param {string} params.fullName
   * @param {string} params.email
   * @param {string} params.password
   * @param {string} params.role
   * @param {string} [params.sipNumber]
   * @param {string} [params.subspecialist]
   * @returns {Promise<{ user: object, accessToken: string, refreshToken: string }>}
   */
  async register({ fullName, email, password, role, sipNumber, subspecialist }) {
    // Check if email already exists
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw ApiError.conflict('Email is already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = await userRepository.create({
      full_name: fullName,
      email,
      password: hashedPassword,
      role,
    });

    // If role is doctor, create doctor profile
    if (role === ROLES.DOCTOR) {
      const doctorId = generateDoctorId();
      await DoctorProfile.create({
        user_id: user.id,
        doctor_code: doctorId,
        sip_number: sipNumber,
        subspecialist,
      });
    }

    // Generate tokens
    const tokens = this.generateTokens(user);

    // Store refresh token
    const refreshTokenExpiry = new Date();
    refreshTokenExpiry.setDate(refreshTokenExpiry.getDate() + 7);
    await refreshTokenRepository.create({
      userId: user.id,
      token: tokens.refreshToken,
      expiresAt: refreshTokenExpiry,
    });

    return {
      user: user.toSafeObject(),
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  /**
   * Authenticate a user with email and password.
   * @param {object} params
   * @param {string} params.email
   * @param {string} params.password
   * @returns {Promise<{ user: object, accessToken: string, refreshToken: string }>}
   */
  async login({ email, password }) {
    // Find user by email
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    // Generate tokens
    const tokens = this.generateTokens(user);

    // Store refresh token in DB
    const refreshTokenExpiry = new Date();
    refreshTokenExpiry.setDate(refreshTokenExpiry.getDate() + 7);
    await refreshTokenRepository.create({
      userId: user.id,
      token: tokens.refreshToken,
      expiresAt: refreshTokenExpiry,
    });

    return {
      user: user.toSafeObject(),
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  /**
   * Logout by revoking the provided refresh token.
   * @param {string} refreshToken
   * @returns {Promise<void>}
   */
  async logout(refreshToken) {
    if (!refreshToken) {
      throw ApiError.badRequest('Refresh token is required');
    }

    await refreshTokenRepository.revokeByToken(refreshToken);
  }

  /**
   * Refresh the access token using a valid refresh token.
   * @param {string} token - Refresh token string
   * @returns {Promise<{ accessToken: string }>}
   */
  async refreshToken(token) {
    // Find refresh token in DB
    const storedToken = await refreshTokenRepository.findByToken(token);
    if (!storedToken) {
      throw ApiError.unauthorized('Invalid refresh token');
    }

    // Check if revoked
    if (storedToken.is_revoked) {
      throw ApiError.unauthorized('Refresh token has been revoked');
    }

    // Check if expired
    if (new Date() > new Date(storedToken.expires_at)) {
      throw ApiError.unauthorized('Refresh token has expired');
    }

    // Verify JWT integrity
    try {
      jwt.verify(token, jwtConfig.refreshSecret);
    } catch (err) {
      throw ApiError.unauthorized('Invalid refresh token');
    }

    // Generate new access token
    const user = storedToken.user;
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = jwt.sign(payload, jwtConfig.accessSecret, {
      expiresIn: jwtConfig.accessExpiry,
    });

    return { accessToken };
  }

  /**
   * Get the currently authenticated user's profile.
   * @param {number} userId
   * @returns {Promise<object>}
   */
  async getCurrentUser(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    return user.toSafeObject();
  }

  /**
   * Change a user's password.
   * @param {number} userId
   * @param {object} params
   * @param {string} params.currentPassword
   * @param {string} params.newPassword
   * @returns {Promise<void>}
   */
  async changePassword(userId, { currentPassword, newPassword }) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    // Compare current password
    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordValid) {
      throw ApiError.badRequest('Current password is incorrect');
    }

    // Hash new password and update
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await userRepository.update(userId, { password: hashedPassword });
  }
}

module.exports = new AuthService();
