const mongoose = require('mongoose');

const datasetSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  fileName: { type: String, required: true },
  filePath: { type: String, required: true },
  fileType: { type: String },
  fileSize: { type: Number },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending', 'assigned', 'completed'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Dataset', datasetSchema);