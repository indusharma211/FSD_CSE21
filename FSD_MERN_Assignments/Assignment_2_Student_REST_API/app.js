const express = require('express');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'student-rest-api' });
});

app.use('/students', studentRoutes);

module.exports = app;
