const express = require('express');
const router = express.Router();
const { getOverview, getAnnotatorPerformance, getProjectStats } = require('../controllers/analyticsController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/overview', protect, authorizeRoles('admin'), getOverview);
router.get('/annotator/:id', protect, getAnnotatorPerformance);
router.get('/project/:id', protect, authorizeRoles('admin'), getProjectStats);

module.exports = router;