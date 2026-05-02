const mongoose = require('mongoose');

const annotationSchema = new mongoose.Schema({
  task: { type: mongoose.Schema.Types.ObjectId, ref: 'Task', required: true },
  annotatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  data: { type: mongoose.Schema.Types.Mixed, required: true }, // flexible: boxes, labels, text tags
  status: { type: String, enum: ['draft', 'submitted'], default: 'draft' },
  timeSpent: { type: Number, default: 0 }, // in seconds
}, { timestamps: true });

module.exports = mongoose.model('Annotation', annotationSchema);