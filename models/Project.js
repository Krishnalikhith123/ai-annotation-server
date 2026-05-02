const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  type: { type: String, enum: ['image', 'text', 'audio', 'video'], required: true },
  labels: [{ type: String }],
  status: { type: String, enum: ['active', 'completed', 'paused'], default: 'active' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedAnnotators: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  assignedReviewers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);