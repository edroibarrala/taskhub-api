const express = require('express');
const app = express();

app.use(express.json());

app.use('/api/tasks', require('./routes/task.routes'));
app.use('/api/external', require('./routes/external.routes'));

module.exports = app;
