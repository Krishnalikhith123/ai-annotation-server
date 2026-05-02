const Task = require('../models/Task');
const Dataset = require('../models/Dataset');

// @POST /api/tasks - Create & Assign Task
const createTask = async (req, res) => {
  const { projectId, datasetId, assignedTo, priority, deadline } = req.body;
  const task = await Task.create({
    project: projectId,
    dataset: datasetId,
    assignedTo,
    priority,
    deadline,
  });

  await Dataset.findByIdAndUpdate(datasetId, { status: 'assigned' });

  res.status(201).json({ success: true, task });
};

// @GET /api/tasks - Get All Tasks
const getTasks = async (req, res) => {
  let filter = {};
  if (req.user.role === 'annotator') filter.assignedTo = req.user._id;
  if (req.query.projectId) filter.project = req.query.projectId;
  if (req.query.status) filter.status = req.query.status;

  const tasks = await Task.find(filter)
    .populate('project', 'title type')
    .populate('dataset', 'fileName filePath fileType')
    .populate('assignedTo', 'name email')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: tasks.length, tasks });
};

// @GET /api/tasks/:id - Get Single Task
const getTaskById = async (req, res) => {
  const task = await Task.findById(req.params.id)
    .populate('project', 'title type labels')
    .populate('dataset', 'fileName filePath fileType')
    .populate('assignedTo', 'name email');
  if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
  res.json({ success: true, task });
};

// @PUT /api/tasks/:id/status - Update Task Status
const updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
  res.json({ success: true, task });
};

// @DELETE /api/tasks/:id - Delete Task
const deleteTask = async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
  res.json({ success: true, message: 'Task deleted' });
};

module.exports = { createTask, getTasks, getTaskById, updateTaskStatus, deleteTask };