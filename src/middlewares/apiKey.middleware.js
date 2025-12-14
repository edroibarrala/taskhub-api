const User = require('../models/User');

module.exports = async (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  if (!apiKey) return res.status(401).json({ message: 'API Key requerida' });

  const user = await User.findOne({ apiKey });
  if (!user) return res.status(403).json({ message: 'API Key inválida' });

  req.user = user;
  next();
};
