const express = require('express');
const router = express.Router();
const { createAnnotation, getAnnotations, getAnnotationById, deleteAnnotation } = require('../controllers/annotationController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.route('/')
  .get(protect, getAnnotations)
  .post(protect, authorizeRoles('annotator', 'admin'), createAnnotation);

router.route('/:id')
  .get(protect, getAnnotationById)
  .delete(protect, authorizeRoles('admin'), deleteAnnotation);

module.exports = router;