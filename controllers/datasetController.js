const Dataset = require('../models/Dataset');
const path = require('path');

// @POST /api/datasets - Upload Dataset
const uploadDataset = async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });

  const dataset = await Dataset.create({
    project: req.body.projectId,
    fileName: req.file.originalname,
    filePath: req.file.path,
    fileType: path.extname(req.file.originalname).toLowerCase(),
    fileSize: req.file.size,
    uploadedBy: req.user._id,
  });

  res.status(201).json({ success: true, dataset });
};

// @GET /api/datasets - Get All Datasets
const getDatasets = async (req, res) => {
  const filter = req.query.projectId ? { project: req.query.projectId } : {};
  const datasets = await Dataset.find(filter)
    .populate('project', 'title')
    .populate('uploadedBy', 'name')
    .sort({ createdAt: -1 });
  res.json({ success: true, count: datasets.length, datasets });
};

// @GET /api/datasets/:id - Get Single Dataset
const getDatasetById = async (req, res) => {
  const dataset = await Dataset.findById(req.params.id)
    .populate('project', 'title type labels')
    .populate('uploadedBy', 'name');
  if (!dataset) return res.status(404).json({ success: false, message: 'Dataset not found' });
  res.json({ success: true, dataset });
};

// @DELETE /api/datasets/:id - Delete Dataset
const deleteDataset = async (req, res) => {
  const dataset = await Dataset.findByIdAndDelete(req.params.id);
  if (!dataset) return res.status(404).json({ success: false, message: 'Dataset not found' });
  res.json({ success: true, message: 'Dataset deleted' });
};

module.exports = { uploadDataset, getDatasets, getDatasetById, deleteDataset };