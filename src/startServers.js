const app = require('./server'); // Import the Express app

const shouldStartSmtpServer = process.env.OWN_SMTP_ENABLED === 'true';

let smtpServer;
if (shouldStartSmtpServer) {
  smtpServer = spawn('node', ['src/localSmtpServer.js'], {
    stdio: 'inherit',
  });
}

// Start the application server directly using app.listen
const port = process.env.PORT || 3000;
const appServer = app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

function shutdown() {
  console.log('\nShutting down servers...');

  // Gracefully kill the SMTP server if it was started
  if (smtpServer) {
    smtpServer.kill('SIGINT');
  }

  // Gracefully close the application server
  appServer.close(() => {
    console.log('App server shutting down...');
  });

  process.exit(0);
}

// Listen for termination signals
process.on('SIGINT', shutdown); // Handle Ctrl+C (SIGINT)
process.on('SIGTERM', shutdown); // Handle termination (SIGTERM)

// If the SMTP server was started, listen for its exit event
if (smtpServer) {
  smtpServer.on('exit', (code, signal) => {
    console.log(`SMTP server exited with code ${code} and signal ${signal}`);
  });
}

appServer.on('exit', (code, signal) => {
  console.log(`App server exited with code ${code} and signal ${signal}`);
});
