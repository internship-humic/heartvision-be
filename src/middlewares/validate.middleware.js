const { validationResult } = require('express-validator');
const ApiResponse = require('../utils/apiResponse');

/**
 * Validation Middleware
 * Runs express-validator's validationResult and returns formatted errors
 * if any validation rules failed.
 */
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
      value: err.value,
    }));

    return ApiResponse.error(res, 'Validation failed', 422, formattedErrors);
  }

  next();
};

module.exports = validate;
