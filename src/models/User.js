const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  role: { type: String, enum: ['USER', 'DEVELOPER'], default: 'USER' },
  apiKey: { type: String, unique: true }
});

module.exports = mongoose.model('User', userSchema);
