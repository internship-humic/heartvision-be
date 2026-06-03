const router = require('express').Router();
const DashboardController = require('../controllers/dashboard.controller');
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Dashboard statistics
 */

/**
 * @swagger
 * /dashboard/patient:
 *   get:
 *     summary: Get patient dashboard statistics
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Patient dashboard retrieved successfully
 */
router.get(
  '/patient',
  authenticate,
  authorize(ROLES.PATIENT),
  DashboardController.getPatientDashboard
);

/**
 * @swagger
 * /dashboard/doctor:
 *   get:
 *     summary: Get doctor dashboard statistics
 *     tags: [Dashboard]
 *     responses:
 *       200:
 *         description: Doctor dashboard retrieved successfully
 */
router.get(
  '/doctor',
  authenticate,
  authorize(ROLES.DOCTOR),
  DashboardController.getDoctorDashboard
);

module.exports = router;
