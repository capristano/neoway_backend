const { incrementRequestCount } = require('../utils/serverStatus');

const requestCounter = (req, res, next) => {
  incrementRequestCount();
  next();
};

module.exports = requestCounter;
