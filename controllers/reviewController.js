const Review = require('../models/Review');
const Task = require('../models/Task');
const Annotation = require('../models/Annotation');

// @POST /api/reviews - Submit Review
const createReview = async (req, res) => {
  const { annotationId, status, feedback, qualityScore } = req.body;

  const existing = await Review.findOne({ annotation: annotationId });
  if (existing) {
    existing.status = status;
    existing.feedback = feedback;
    existing.qualityScore = qualityScore;
    existing.reviewedBy = req.user._id;
    await existing.save();
    return res.json({ success: true, review: existing });
  }

  const review = await Review.create({
    annotation: annotationId,
    reviewedBy: req.user._id,
    status,
    feedback,
    qualityScore,
  });

  // Update task status based on review
  const annotation = await Annotation.findById(annotationId);
  if (annotation) {
    const taskStatus = status === 'approved' ? 'approved' : status === 'rejected' ? 'rejected' : 'in_progress';
    await Task.findByIdAndUpdate(annotation.task, { status: taskStatus });
  }

  res.status(201).json({ success: true, review });
};

// @GET /api/reviews - Get All Reviews
const getReviews = async (req, res) => {
  const filter = req.query.annotationId ? { annotation: req.query.annotationId } : {};
  const reviews = await Review.find(filter)
    .populate('annotation')
    .populate('reviewedBy', 'name email')
    .sort({ createdAt: -1 });
  res.json({ success: true, count: reviews.length, reviews });
};

// @GET /api/reviews/:id - Get Single Review
const getReviewById = async (req, res) => {
  const review = await Review.findById(req.params.id)
    .populate('annotation')
    .populate('reviewedBy', 'name email');
  if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
  res.json({ success: true, review });
};

module.exports = { createReview, getReviews, getReviewById };