const router = require('express').Router();
const UserController = require('../controllers/user.controller');
const authenticate = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');
const { uploadAvatar } = require('../middlewares/upload.middleware');
const validate = require('../middlewares/validate.middleware');
const { updateProfileValidator } = require('../validators/user.validator');
const { ROLES } = require('../utils/constants');

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User profile management
 */

/**
 * @swagger
 * /users/profile:
 *   get:
 *     summary: Get current user's full profile
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Profile retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get('/profile', authenticate, UserController.getProfile);

/**
 * @swagger
 * /users/profile:
 *   put:
 *     summary: Update current user's profile
 *     tags: [Users]
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *               phone:
 *                 type: string
 *               dateOfBirth:
 *                 type: string
 *                 format: date
 *               bloodType:
 *                 type: string
 *               allergies:
 *                 type: string
 *               address:
 *                 type: string
 *     responses:
 *       200:
 *         description: Profile updated successfully
 */
router.put('/profile', authenticate, updateProfileValidator, validate, UserController.updateProfile);

/**
 * @swagger
 * /users/profile/avatar:
 *   post:
 *     summary: Upload profile photo (doctor only)
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Avatar uploaded successfully
 *       403:
 *         description: Only doctors can upload avatars
 */
router.post(
  '/profile/avatar',
  authenticate,
  authorize(ROLES.DOCTOR),
  uploadAvatar,
  UserController.uploadAvatar
);

module.exports = router;
