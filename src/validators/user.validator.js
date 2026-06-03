const { body } = require('express-validator');

const updateProfileValidator = [
  body('fullName')
    .optional()
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters'),

  body('phone')
    .optional()
    .isString()
    .withMessage('Phone must be a string'),

  body('dateOfBirth')
    .optional()
    .isDate()
    .withMessage('Date of birth must be a valid date'),

  body('bloodType')
    .optional()
    .isString()
    .withMessage('Blood type must be a string'),

  body('allergies')
    .optional()
    .isString()
    .withMessage('Allergies must be a string'),

  body('address')
    .optional()
    .isString()
    .withMessage('Address must be a string'),
];

module.exports = {
  updateProfileValidator,
};
