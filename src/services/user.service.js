const ApiError = require('../utils/apiError');
const { ROLES } = require('../utils/constants');
const userRepository = require('../repositories/user.repository');
const doctorRepository = require('../repositories/doctor.repository');

class UserService {
  /**
   * Get a user's full profile. Includes doctorProfile and schedules for doctors.
   * @param {number} userId
   * @returns {Promise<object>}
   */
  async getProfile(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    const safeUser = user.toSafeObject();

    // If the user is a doctor, include full doctor profile with schedules
    if (user.role === ROLES.DOCTOR) {
      const doctorProfile = await doctorRepository.findByUserId(userId);
      if (doctorProfile) {
        safeUser.doctorProfile = doctorProfile;
      }
    }

    return safeUser;
  }

  /**
   * Update basic user profile fields.
   * @param {number} userId
   * @param {object} data
   * @param {string} [data.fullName]
   * @param {string} [data.phone]
   * @param {string} [data.dateOfBirth]
   * @param {string} [data.bloodType]
   * @param {string} [data.allergies]
   * @param {string} [data.address]
   * @returns {Promise<object>}
   */
  async updateProfile(userId, data) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    const updateData = {};
    if (data.fullName !== undefined) updateData.full_name = data.fullName;
    if (data.phone !== undefined) updateData.phone = data.phone;
    if (data.dateOfBirth !== undefined) updateData.date_of_birth = data.dateOfBirth;
    if (data.bloodType !== undefined) updateData.blood_type = data.bloodType;
    if (data.allergies !== undefined) updateData.allergies = data.allergies;
    if (data.address !== undefined) updateData.address = data.address;

    const updatedUser = await userRepository.update(userId, updateData);
    return updatedUser.toSafeObject();
  }

  /**
   * Upload an avatar (profile photo) for a doctor user.
   * @param {number} userId
   * @param {string} filePath - Path to the uploaded file
   * @returns {Promise<object>}
   */
  async uploadAvatar(userId, filePath) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    if (user.role !== ROLES.DOCTOR) {
      throw ApiError.forbidden('Only doctors can upload a profile photo');
    }

    const doctorProfile = await doctorRepository.findByUserId(userId);
    if (!doctorProfile) {
      throw ApiError.notFound('Doctor profile not found');
    }

    const updatedProfile = await doctorRepository.updateProfilePhoto(
      doctorProfile.id,
      filePath
    );

    return updatedProfile;
  }
}

module.exports = new UserService();
