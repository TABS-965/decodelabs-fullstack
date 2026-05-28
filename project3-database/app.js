const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Create and connect to database file
const db = new Database('tasks.db');

// Create tasks table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    category TEXT DEFAULT 'Work',
    completed INTEGER DEFAULT 0,
    createdAt TEXT DEFAULT (datetime('now'))
  )
`);

console.log('Database connected and table ready!');

// GET all tasks
app.get('/api/tasks', (req, res) => {
  const tasks = db.prepare('SELECT * FROM tasks').all();
  res.json({ success: true, count: tasks.length, tasks });
});

// POST create new task
app.post('/api/tasks', (req, res) => {
  const { title, category } = req.body;

  if (!title) {
    return res.status(400).json({ success: false, message: 'Title is required!' });
  }

  const stmt = db.prepare(
    'INSERT INTO tasks (title, category) VALUES (?, ?)'
  );
  const result = stmt.run(title, category || 'Work');

  const newTask = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);

  res.status(201).json({ success: true, message: 'Task created!', task: newTask });
});

// PUT update task
app.put('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { completed } = req.body;

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found!' });
  }

  db.prepare('UPDATE tasks SET completed = ? WHERE id = ?').run(completed ? 1 : 0, id);
  const updated = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

  res.json({ success: true, message: 'Task updated!', task: updated });
});

// DELETE task
app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

  if (!task) {
    return res.status(404).json({ success: false, message: 'Task not found!' });
  }

  db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  res.json({ success: true, message: 'Task deleted!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Database server running at http://localhost:${PORT}`);
  console.log('Endpoints:');
  console.log('  GET    /api/tasks');
  console.log('  POST   /api/tasks');
  console.log('  PUT    /api/tasks/:id');
  console.log('  DELETE /api/tasks/:id');
});