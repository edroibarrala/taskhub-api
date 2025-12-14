const axios = require('axios');

exports.getRandomQuote = async () => {
  const res = await axios.get('https://api.quotable.io/random');
  return res.data;
};
