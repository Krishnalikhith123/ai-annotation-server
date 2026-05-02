const express = require('express');
const router = express.Router();
const {
  createProject, getProjects, getProjectById,
  updateProject, deleteProject, assignUsers,
} = require('../controllers/projectController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.route('/')
  .get(protect, getProjects)
  .post(protect, authorizeRoles('admin'), createProject);

router.route('/:id')
  .get(protect, getProjectById)
  .put(protect, authorizeRoles('admin'), updateProject)
  .delete(protect, authorizeRoles('admin'), deleteProject);

router.post('/:id/assign', protect, authorizeRoles('admin'), assignUsers);

module.exports = router;