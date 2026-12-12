require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// JSON parsing middleware
app.use(express.json());

// Bonus: Custom middleware to log incoming requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

// Serve static HTML page at / (and plain text if explicitly requested via curl)
app.get('/', (req, res, next) => {
  if (req.headers.accept && req.headers.accept.includes('text/plain')) {
    return res.send('My Week 2 API!');
  }
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

// POST /user -> Accepts {name, email}; responds "Hello, [name]!"
app.post('/user', (req, res) => {
  const { name, email } = req.body || {};

  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }

  return res.status(201).send(`Hello, ${name}!`);
});

// GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
  return res.send(`User ${req.params.id} profile`);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});