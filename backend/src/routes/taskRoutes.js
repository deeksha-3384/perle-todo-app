const express = require('express');
const {
  getTasks,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
} = require('../controllers/taskController');
const { validateTaskId, validateTaskTitle } = require('../middleware/validate');

const router = express.Router();

router.route('/').get(getTasks).post(validateTaskTitle, createTask);
router.put('/:id', validateTaskId, validateTaskTitle, updateTask);
router.patch('/:id/toggle', validateTaskId, toggleTask);
router.delete('/:id', validateTaskId, deleteTask);

module.exports = router;