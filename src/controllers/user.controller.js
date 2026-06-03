const userService = require('../services/user.service');
const ApiResponse = require('../utils/apiResponse');

class UserController {
  /**
   * Get the authenticated user's full profile.
   * GET /api/users/profile
   */
  static async getProfile(req, res, next) {
    try {
      const profile = await userService.getProfile(req.user.id);

      return ApiResponse.success(res, { user: profile }, 'Profile retrieved successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update the authenticated user's profile.
   * PUT /api/users/profile
   */
  static async updateProfile(req, res, next) {
    try {
      const { fullName, phone, dateOfBirth, bloodType, allergies, address } = req.body;

      const updatedUser = await userService.updateProfile(req.user.id, {
        fullName,
        phone,
        dateOfBirth,
        bloodType,
        allergies,
        address,
      });

      return ApiResponse.success(res, { user: updatedUser }, 'Profile updated successfully');
    } catch (error) {
      next(error);
    }
  }

  /**
   * Upload an avatar/profile photo for a doctor.
   * POST /api/users/profile/avatar
   */
  static async uploadAvatar(req, res, next) {
    try {
      if (!req.file) {
        return ApiResponse.error(res, 'No file uploaded', 400);
      }

      const filePath = req.file.path;
      const updatedProfile = await userService.uploadAvatar(req.user.id, filePath);

      return ApiResponse.success(
        res,
        { doctorProfile: updatedProfile },
        'Profile photo uploaded successfully'
      );
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;
