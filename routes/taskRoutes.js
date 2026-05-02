const express = require('express');
const router = express.Router();
const { createTask, getTasks, getTaskById, updateTaskStatus, deleteTask } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.route('/')
  .get(protect, getTasks)
  .post(protect, authorizeRoles('admin'), createTask);

router.route('/:id')
  .get(protect, getTaskById)
  .delete(protect, authorizeRoles('admin'), deleteTask);

router.put('/:id/status', protect, updateTaskStatus);

module.exports = router;