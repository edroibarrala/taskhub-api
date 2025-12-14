require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./src/app');

mongoose.connect(process.env.MONGO_URI);

app.listen(3000, () => console.log('TaskHub API running'));
