const app = require('./server'); // Import the Express app

// Start the application server directly using app.listen
const port = process.env.PORT || 3000;
const appServer = app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

function shutdown() {
  console.log('\nShutting down server...');

  // Gracefully close the application server
  appServer.close(() => {
    console.log('App server shutting down...');
  });

  process.exit(0);
}

// Listen for termination signals
process.on('SIGINT', shutdown); // Handle Ctrl+C (SIGINT)
process.on('SIGTERM', shutdown); // Handle termination (SIGTERM)

appServer.on('exit', (code, signal) => {
  console.log(`App server exited with code ${code} and signal ${signal}`);
});
