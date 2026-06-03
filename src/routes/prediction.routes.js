const router = require('express').Router();
const PredictionController = require('../controllers/prediction.controller');
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');
const { uploadXray } = require('../middlewares/upload.middleware');
const validate = require('../middlewares/validate.middleware');
const { selectDoctorValidator, addNotesValidator } = require('../validators/prediction.validator');
const { ROLES } = require('../utils/constants');

/**
 * @swagger
 * tags:
 *   name: Predictions
 *   description: X-ray prediction and detection flow
 */

/**
 * @swagger
 * /predictions/upload:
 *   post:
 *     summary: Upload X-ray image for AI analysis (Step 1-2)
 *     tags: [Predictions]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               xray:
 *                 type: string
 *                 format: binary
 *                 description: X-ray image (JPG/PNG, max 10MB)
 *     responses:
 *       201:
 *         description: X-ray uploaded and analyzed successfully
 *       400:
 *         description: No file uploaded or invalid file
 */
router.post(
  '/upload',
  authenticate,
  authorize(ROLES.PATIENT),
  uploadXray,
  PredictionController.upload
);

/**
 * @swagger
 * /predictions:
 *   get:
 *     summary: List patient's predictions with optional filter
 *     tags: [Predictions]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending_ai, pending_doctor, pending_notes, waiting_verification, verified]
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Predictions retrieved successfully
 */
router.get('/', authenticate, authorize(ROLES.PATIENT), PredictionController.getAll);

/**
 * @swagger
 * /predictions/{id}:
 *   get:
 *     summary: Get prediction detail
 *     tags: [Predictions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Prediction retrieved successfully
 *       404:
 *         description: Prediction not found
 */
router.get('/:id', authenticate, PredictionController.getById);

/**
 * @swagger
 * /predictions/{id}/select-doctor:
 *   put:
 *     summary: Select a doctor for prediction (Step 3)
 *     tags: [Predictions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [doctorId]
 *             properties:
 *               doctorId:
 *                 type: string
 *                 format: uuid
 *     responses:
 *       200:
 *         description: Doctor selected successfully
 */
router.put(
  '/:id/select-doctor',
  authenticate,
  authorize(ROLES.PATIENT),
  selectDoctorValidator,
  validate,
  PredictionController.selectDoctor
);

/**
 * @swagger
 * /predictions/{id}/notes:
 *   put:
 *     summary: Add patient notes (Step 4)
 *     tags: [Predictions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [notes]
 *             properties:
 *               notes:
 *                 type: string
 *     responses:
 *       200:
 *         description: Notes added successfully
 */
router.put(
  '/:id/notes',
  authenticate,
  authorize(ROLES.PATIENT),
  addNotesValidator,
  validate,
  PredictionController.addNotes
);

/**
 * @swagger
 * /predictions/{id}:
 *   delete:
 *     summary: Delete a prediction
 *     tags: [Predictions]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Prediction deleted successfully
 */
router.delete('/:id', authenticate, authorize(ROLES.PATIENT), PredictionController.delete);

module.exports = router;
