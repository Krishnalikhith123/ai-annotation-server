const Annotation = require('../models/Annotation');
const Task = require('../models/Task');

// @POST /api/annotations - Save Annotation
const createAnnotation = async (req, res) => {
  const { taskId, data, status, timeSpent } = req.body;

  const existing = await Annotation.findOne({ task: taskId, annotatedBy: req.user._id });
  if (existing) {
    existing.data = data;
    existing.status = status || 'draft';
    existing.timeSpent = timeSpent || existing.timeSpent;
    await existing.save();
    return res.json({ success: true, annotation: existing });
  }

  const annotation = await Annotation.create({
    task: taskId,
    annotatedBy: req.user._id,
    data,
    status: status || 'draft',
    timeSpent,
  });

  if (status === 'submitted') {
    await Task.findByIdAndUpdate(taskId, { status: 'submitted' });
  }

  res.status(201).json({ success: true, annotation });
};

// @GET /api/annotations - Get All Annotations
const getAnnotations = async (req, res) => {
  let filter = {};
  if (req.user.role === 'annotator') filter.annotatedBy = req.user._id;
  if (req.query.taskId) filter.task = req.query.taskId;

  const annotations = await Annotation.find(filter)
    .populate('task', 'status priority')
    .populate('annotatedBy', 'name email')
    .sort({ updatedAt: -1 });

  res.json({ success: true, count: annotations.length, annotations });
};

// @GET /api/annotations/:id - Get Single Annotation
const getAnnotationById = async (req, res) => {
  const annotation = await Annotation.findById(req.params.id)
    .populate('task')
    .populate('annotatedBy', 'name email');
  if (!annotation) return res.status(404).json({ success: false, message: 'Annotation not found' });
  res.json({ success: true, annotation });
};

// @DELETE /api/annotations/:id - Delete Annotation
const deleteAnnotation = async (req, res) => {
  const annotation = await Annotation.findByIdAndDelete(req.params.id);
  if (!annotation) return res.status(404).json({ success: false, message: 'Annotation not found' });
  res.json({ success: true, message: 'Annotation deleted' });
};

module.exports = { createAnnotation, getAnnotations, getAnnotationById, deleteAnnotation };