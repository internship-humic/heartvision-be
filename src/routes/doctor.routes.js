const router = require('express').Router();
const DoctorController = require('../controllers/doctor.controller');
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');
const validate = require('../middlewares/validate.middleware');
const { updateScheduleValidator } = require('../validators/doctor.validator');
const { ROLES } = require('../utils/constants');

/**
 * @swagger
 * tags:
 *   name: Doctors
 *   description: Doctor directory and schedule management
 */

/**
 * @swagger
 * /doctors:
 *   get:
 *     summary: List all doctors with optional search and pagination
 *     tags: [Doctors]
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name or specialization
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
 *         description: Doctors retrieved successfully
 */
router.get('/', authenticate, DoctorController.getAllDoctors);

/**
 * @swagger
 * /doctors/{id}:
 *   get:
 *     summary: Get doctor detail with schedule
 *     tags: [Doctors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Doctor retrieved successfully
 *       404:
 *         description: Doctor not found
 */
router.get('/:id', authenticate, DoctorController.getDoctorById);

/**
 * @swagger
 * /doctors/schedule:
 *   put:
 *     summary: Update doctor's practice schedule
 *     tags: [Doctors]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [startDate, endDate, startTime, endTime]
 *             properties:
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *               startTime:
 *                 type: string
 *                 example: "09:00"
 *               endTime:
 *                 type: string
 *                 example: "17:00"
 *     responses:
 *       200:
 *         description: Schedule updated successfully
 *       403:
 *         description: Only doctors can update schedule
 */
router.put(
  '/schedule',
  authenticate,
  authorize(ROLES.DOCTOR),
  updateScheduleValidator,
  validate,
  DoctorController.updateSchedule
);

module.exports = router;
