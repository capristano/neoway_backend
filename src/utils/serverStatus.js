let serverStartTime = Date.now();
let totalRequests = 0;

const incrementRequestCount = () => {
  totalRequests += 1;
};

const formatDuration = (seconds) => {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const parts = [];
  if (days) parts.push(`${days}d`);
  if (hours) parts.push(`${hours}h`);
  if (minutes) parts.push(`${minutes}m`);
  parts.push(`${secs}s`);

  return parts.join(' ');
};

const getServerStatus = () => {
  const now = Date.now();
  const uptimeSeconds = Math.floor((now - serverStartTime) / 1000);

  return {
    uptimeSeconds,
    uptimeHuman: formatDuration(uptimeSeconds),
    totalRequestsSinceStart: totalRequests,
    startedAt: new Date(serverStartTime).toISOString(),
  };
};

module.exports = {
  incrementRequestCount,
  getServerStatus,
};
