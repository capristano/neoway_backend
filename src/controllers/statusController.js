const { getServerStatus } = require('../utils/serverStatus');

const getStatus = (req, res) => {
  const status = getServerStatus();
  res.json(status);
};

module.exports = {
  getStatus,
};
