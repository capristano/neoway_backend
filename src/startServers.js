const { spawn } = require('child_process');

const shouldStartSmtpServer = process.env.OWN_SMTP_ENABLED === 'true';

let smtpServer;
if (shouldStartSmtpServer) {
  smtpServer = spawn('node', ['src/localSmtpServer.js'], {
    stdio: 'inherit',
  });
}

const appServer = spawn('node', ['src/server.js'], { stdio: 'inherit' });

function shutdown() {
  console.log('\nShutting down servers...');

  // Gracefully kill the SMTP server if it was started
  if (smtpServer) {
    smtpServer.kill('SIGINT');
  }

  // Gracefully kill the application server
  appServer.kill('SIGINT');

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
