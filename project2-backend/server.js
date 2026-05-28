// Import required packages
const express = require('express');
const cors = require('cors');

// Create the app
const app = express();
const PORT = 3000;

// Middleware - allows JSON data and cross-origin requests
app.use(cors());
app.use(express.json());

// Temporary storage (like a mini database for now)
let tasks = [];
let nextId = 1;

// ==========================================
// ROUTES (API Endpoints)
// ==========================================

// GET / - Welcome message
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to TaskFlow API!',
    version: '1.0.0'
  });
});

// GET /api/tasks - Get ALL tasks
app.get('/api/tasks', (req, res) => {
  res.json({
    success: true,
    count: tasks.length,
    tasks: tasks
  });
});

// POST /api/tasks - CREATE a new task
app.post('/api/tasks', (req, res) => {
  const { title, category } = req.body;

  // Validation
  if (!title) {
    return res.status(400).json({
      success: false,
      message: 'Title is required!'
    });
  }

  // Create new task object
  const newTask = {
    id: nextId++,
    title: title,
    category: category || 'Work',
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: 'Task created!',
    task: newTask
  });
});

// PUT /api/tasks/:id - UPDATE a task
app.put('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Task not found!'
    });
  }

  tasks[taskIndex] = { ...tasks[taskIndex], ...req.body };

  res.json({
    success: true,
    message: 'Task updated!',
    task: tasks[taskIndex]
  });
});

// DELETE /api/tasks/:id - DELETE a task
app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const taskIndex = tasks.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Task not found!'
    });
  }

  tasks.splice(taskIndex, 1);

  res.json({
    success: true,
    message: 'Task deleted!'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('API Endpoints:');
  console.log('  GET    /api/tasks');
  console.log('  POST   /api/tasks');
  console.log('  PUT    /api/tasks/:id');
  console.log('  DELETE /api/tasks/:id');
});