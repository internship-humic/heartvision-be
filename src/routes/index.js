const router = require('express').Router();

const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const doctorRoutes = require('./doctor.routes');
const predictionRoutes = require('./prediction.routes');
const verificationRoutes = require('./verification.routes');
const dashboardRoutes = require('./dashboard.routes');

// Mount all route modules
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/doctors', doctorRoutes);
router.use('/predictions', predictionRoutes);
router.use('/verifications', verificationRoutes);
router.use('/dashboard', dashboardRoutes);

module.exports = router;
