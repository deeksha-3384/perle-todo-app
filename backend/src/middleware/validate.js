const mongoose = require('mongoose');

const validateTaskId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400);
    return next(new Error('Invalid task id'));
  }
  next();
};

const validateTaskTitle = (req, res, next) => {
  const { title } = req.body;

  if (typeof title !== 'string' || title.trim().length === 0) {
    res.status(400);
    return next(new Error('Task title is required'));
  }
  if (title.trim().length > 200) {
    res.status(400);
    return next(new Error('Task title cannot exceed 200 characters'));
  }
  next();
};

module.exports = { validateTaskId, validateTaskTitle };