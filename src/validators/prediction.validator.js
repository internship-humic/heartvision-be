const { body, param } = require('express-validator');

const selectDoctorValidator = [
  param('id')
    .isUUID()
    .withMessage('Prediction ID must be a valid UUID'),

  body('doctorId')
    .notEmpty()
    .withMessage('Doctor ID is required')
    .isUUID()
    .withMessage('Doctor ID must be a valid UUID'),
];

const addNotesValidator = [
  param('id')
    .isUUID()
    .withMessage('Prediction ID must be a valid UUID'),

  body('notes')
    .notEmpty()
    .withMessage('Notes are required')
    .isString()
    .withMessage('Notes must be a string'),
];

module.exports = {
  selectDoctorValidator,
  addNotesValidator,
};
