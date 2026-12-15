const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Express CI/CD Demo!',
    status: 'ok',
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/greet', (req, res) => {
  const name = (req.query.name || 'World').toString().trim() || 'World';
  res.json({
    greeting: `Hello, ${name}!`,
  });
});

module.exports = app;
