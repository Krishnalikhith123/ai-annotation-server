const express = require('express');
const router = express.Router();
const { createReview, getReviews, getReviewById } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.route('/')
  .get(protect, getReviews)
  .post(protect, authorizeRoles('reviewer', 'admin'), createReview);

router.route('/:id')
  .get(protect, getReviewById);

module.exports = router;