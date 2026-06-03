const ApiError = require('../utils/apiError');

/**
 * Role Authorization Middleware Factory
 * Returns middleware that checks if the authenticated user's role
 * is included in the list of allowed roles.
 *
 * @param  {...string} roles - Allowed roles (e.g., 'doctor', 'patient')
 * @returns {Function} Express middleware
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(ApiError.unauthorized('Authentication is required'));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        ApiError.forbidden(
          `Access denied. Required role(s): ${roles.join(', ')}`
        )
      );
    }

    next();
  };
};

module.exports = authorize;
