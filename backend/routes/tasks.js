const express = require('express');
const router = express.Router();
const {validateTask} =require( '../middleware/validation.js');


let tasks = [];
let nextId = 1;

//Get all tasks
router.get('/', (req, res) => {
  res.json(tasks);
});

//Create a new task
router.post('/', validateTask, (req, res) => {
  const { title, description, completed, priority } = req.body;
  const newTask = { id: nextId++, title: title.trim(), description, completed, createdAt: new Date(), priority };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

//update a task
router.put('/:id', validateTask, (req, res) => {
    const taskId = parseInt(req.params.id);
    const { title, description, completed, createdAt, priority } = req.body;
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }
    tasks[taskIndex] = { id: taskId, title: title.trim(), description, completed, createdAt: new Date(createdAt), priority };
    res.status(201).json(tasks[taskIndex]);
  });

//Delete a task
router.delete('/:id', (req, res) => {
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(task => task.id === taskId);
  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }
  const [removed] = tasks.splice(taskIndex, 1);
  res.status(201).json(removed);
});

//Toggle task completion status
router.patch('/:id/toggle', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    res.status(201).json(tasks[taskIndex]);
  });

module.exports = router;