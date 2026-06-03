const router = require('express').Router();
const VerificationController = require('../controllers/verification.controller');
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { verifyValidator } = require('../validators/verification.validator');
const { ROLES } = require('../utils/constants');

/**
 * @swagger
 * tags:
 *   name: Verifications
 *   description: Doctor verification workflow
 */

/**
 * @swagger
 * /verifications/queue:
 *   get:
 *     summary: Get verification queue (pending scans)
 *     tags: [Verifications]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [all, verified, pending]
 *           default: all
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
 *         description: Queue retrieved successfully
 */
router.get(
  '/queue',
  authenticate,
  authorize(ROLES.DOCTOR),
  VerificationController.getQueue
);

/**
 * @swagger
 * /verifications/history:
 *   get:
 *     summary: Get all patient history for this doctor
 *     tags: [Verifications]
 *     parameters:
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
 *         description: History retrieved successfully
 */
router.get(
  '/history',
  authenticate,
  authorize(ROLES.DOCTOR),
  VerificationController.getHistory
);

/**
 * @swagger
 * /verifications/{id}:
 *   get:
 *     summary: Get verification detail for a prediction
 *     tags: [Verifications]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Detail retrieved successfully
 *       404:
 *         description: Prediction not found
 */
router.get(
  '/:id',
  authenticate,
  authorize(ROLES.DOCTOR),
  VerificationController.getDetail
);

/**
 * @swagger
 * /verifications/{id}/verify:
 *   put:
 *     summary: Verify (approve) a prediction with clinical notes
 *     tags: [Verifications]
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
 *             required: [doctorNotes]
 *             properties:
 *               doctorNotes:
 *                 type: string
 *               doctorAssessment:
 *                 type: string
 *               aiAccuracyConfirmed:
 *                 type: boolean
 *               ecgRequired:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Prediction verified successfully
 */
router.put(
  '/:id/verify',
  authenticate,
  authorize(ROLES.DOCTOR),
  verifyValidator,
  validate,
  VerificationController.verify
);

module.exports = router;
