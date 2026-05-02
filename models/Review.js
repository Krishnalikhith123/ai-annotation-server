const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  annotation: { type: mongoose.Schema.Types.ObjectId, ref: 'Annotation', required: true },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['approved', 'rejected', 'rework'], required: true },
  feedback: { type: String },
  qualityScore: { type: Number, min: 0, max: 100 },
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);