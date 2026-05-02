const express = require('express');
const router = express.Router();
const { uploadDataset, getDatasets, getDatasetById, deleteDataset } = require('../controllers/datasetController');
const { protect } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const { upload } = require('../middleware/uploadMiddleware');

router.route('/')
  .get(protect, getDatasets)
  .post(protect, authorizeRoles('admin'), upload.single('file'), uploadDataset);

router.route('/:id')
  .get(protect, getDatasetById)
  .delete(protect, authorizeRoles('admin'), deleteDataset);

module.exports = router;