const Task = require('../models/Task');
const asyncHandler = require('../middleware/asyncHandler');

// GET /api/tasks
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
});

// POST /api/tasks
const createTask = asyncHandler(async (req, res) => {
  const task = await Task.create({ title: req.body.title });
  res.status(201).json(task);
});

// PUT /api/tasks/:id
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { title: req.body.title },
    { new: true, runValidators: true }
  );
  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }
  res.json(task);
});

// PATCH /api/tasks/:id/toggle
const toggleTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }
  task.completed = !task.completed;
  await task.save();
  res.json(task);
});

// DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }
  res.json({ message: 'Task deleted', id: task._id });
});

module.exports = { getTasks, createTask, updateTask, toggleTask, deleteTask };