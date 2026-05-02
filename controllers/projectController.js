const Project = require('../models/Project');

// @POST /api/projects - Create Project
const createProject = async (req, res) => {
  const { title, description, type, labels } = req.body;
  const project = await Project.create({
    title,
    description,
    type,
    labels,
    createdBy: req.user._id,
  });
  res.status(201).json({ success: true, project });
};

// @GET /api/projects - Get All Projects
const getProjects = async (req, res) => {
  let query = {};
  if (req.user.role === 'annotator' || req.user.role === 'reviewer') {
    query = {
      $or: [
        { assignedAnnotators: req.user._id },
        { assignedReviewers: req.user._id },
      ],
    };
  }
  const projects = await Project.find(query)
    .populate('createdBy', 'name email')
    .populate('assignedAnnotators', 'name email')
    .populate('assignedReviewers', 'name email')
    .sort({ createdAt: -1 });
  res.json({ success: true, count: projects.length, projects });
};

// @GET /api/projects/:id - Get Single Project
const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('createdBy', 'name email')
    .populate('assignedAnnotators', 'name email')
    .populate('assignedReviewers', 'name email');
  if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
  res.json({ success: true, project });
};

// @PUT /api/projects/:id - Update Project
const updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
  res.json({ success: true, project });
};

// @DELETE /api/projects/:id - Delete Project
const deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
  res.json({ success: true, message: 'Project deleted' });
};

// @POST /api/projects/:id/assign - Assign Users to Project
const assignUsers = async (req, res) => {
  const { annotators, reviewers } = req.body;
  const project = await Project.findByIdAndUpdate(
    req.params.id,
    {
      $addToSet: {
        assignedAnnotators: { $each: annotators || [] },
        assignedReviewers: { $each: reviewers || [] },
      },
    },
    { new: true }
  );
  if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
  res.json({ success: true, project });
};

module.exports = { createProject, getProjects, getProjectById, updateProject, deleteProject, assignUsers };