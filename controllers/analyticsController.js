const Project = require('../models/Project');
const Task = require('../models/Task');
const Annotation = require('../models/Annotation');
const Review = require('../models/Review');
const User = require('../models/User');

// @GET /api/analytics/overview - Admin Dashboard Stats
const getOverview = async (req, res) => {
  const [totalProjects, totalTasks, totalUsers, totalAnnotations] = await Promise.all([
    Project.countDocuments(),
    Task.countDocuments(),
    User.countDocuments(),
    Annotation.countDocuments(),
  ]);

  const taskStats = await Task.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const projectStats = await Project.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  res.json({
    success: true,
    overview: { totalProjects, totalTasks, totalUsers, totalAnnotations },
    taskStats,
    projectStats,
  });
};

// @GET /api/analytics/annotator/:id - Annotator Performance
const getAnnotatorPerformance = async (req, res) => {
  const userId = req.params.id;

  const [totalTasks, submittedTasks, approvedTasks, rejectedTasks] = await Promise.all([
    Task.countDocuments({ assignedTo: userId }),
    Task.countDocuments({ assignedTo: userId, status: 'submitted' }),
    Task.countDocuments({ assignedTo: userId, status: 'approved' }),
    Task.countDocuments({ assignedTo: userId, status: 'rejected' }),
  ]);

  const avgScore = await Review.aggregate([
    {
      $lookup: {
        from: 'annotations',
        localField: 'annotation',
        foreignField: '_id',
        as: 'annotation',
      },
    },
    { $unwind: '$annotation' },
    { $match: { 'annotation.annotatedBy': userId } },
    { $group: { _id: null, avgScore: { $avg: '$qualityScore' } } },
  ]);

  res.json({
    success: true,
    performance: {
      totalTasks,
      submittedTasks,
      approvedTasks,
      rejectedTasks,
      accuracyRate: totalTasks > 0 ? ((approvedTasks / totalTasks) * 100).toFixed(1) : 0,
      avgQualityScore: avgScore[0]?.avgScore?.toFixed(1) || 0,
    },
  });
};

// @GET /api/analytics/project/:id - Project Stats
const getProjectStats = async (req, res) => {
  const projectId = req.params.id;

  const taskStats = await Task.aggregate([
    { $match: { project: projectId } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const totalTasks = await Task.countDocuments({ project: projectId });
  const completedTasks = await Task.countDocuments({ project: projectId, status: 'approved' });

  res.json({
    success: true,
    stats: {
      totalTasks,
      completedTasks,
      completionRate: totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0,
      taskStats,
    },
  });
};

module.exports = { getOverview, getAnnotatorPerformance, getProjectStats };