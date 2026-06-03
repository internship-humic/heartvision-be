const { body, param } = require('express-validator');

const verifyValidator = [
  param('id')
    .isUUID()
    .withMessage('Prediction ID must be a valid UUID'),

  body('doctorNotes')
    .notEmpty()
    .withMessage('Doctor notes are required')
    .isString()
    .withMessage('Doctor notes must be a string'),

  body('doctorAssessment')
    .optional()
    .isString()
    .withMessage('Doctor assessment must be a string'),

  body('aiAccuracyConfirmed')
    .optional()
    .isBoolean()
    .withMessage('AI accuracy confirmed must be a boolean'),

  body('ecgRequired')
    .optional()
    .isBoolean()
    .withMessage('ECG required must be a boolean'),
];

module.exports = {
  verifyValidator,
};
