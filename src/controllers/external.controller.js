const { getRandomQuote } = require('../services/externalApi.service');

exports.quote = async (req, res) => {
  const quote = await getRandomQuote();
  res.json(quote);
};
