const multer = require('multer');
const { xrayUpload, avatarUpload } = require('../config/multer');
const ApiError = require('../utils/apiError');

/**
 * Wraps a multer upload middleware to handle MulterError gracefully.
 *
 * @param {Function} uploadMiddleware - The multer middleware (e.g., xrayUpload.single('xray'))
 * @returns {Function} Express middleware
 */
const wrapMulterUpload = (uploadMiddleware) => {
  return (req, res, next) => {
    uploadMiddleware(req, res, (err) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          switch (err.code) {
            case 'LIMIT_FILE_SIZE':
              return next(ApiError.badRequest('File size exceeds the allowed limit'));
            case 'LIMIT_FILE_COUNT':
              return next(ApiError.badRequest('Too many files uploaded'));
            case 'LIMIT_UNEXPECTED_FILE':
              return next(ApiError.badRequest(`Unexpected field name: ${err.field}`));
            default:
              return next(ApiError.badRequest(`Upload error: ${err.message}`));
          }
        }

        // Non-multer error (e.g., file filter rejection)
        return next(ApiError.badRequest(err.message || 'File upload failed'));
      }

      next();
    });
  };
};

/**
 * Middleware for uploading a single X-ray image.
 * Field name: 'xray'
 */
const uploadXray = wrapMulterUpload(xrayUpload.single('xray'));

/**
 * Middleware for uploading a single avatar image.
 * Field name: 'avatar'
 */
const uploadAvatar = wrapMulterUpload(avatarUpload.single('avatar'));

module.exports = {
  uploadXray,
  uploadAvatar,
};
