const { SMTPServer } = require('smtp-server');
const simpleParser = require('mailparser').simpleParser;
const bcrypt = require('bcryptjs');
const User = require('./models/user');
const sequelize = require('./config/database');
require('dotenv').config();

sequelize.sync(); // Ensure the database is synced
const port = process.env.SMTP_SERVER_PORT;

const server = new SMTPServer({
  authOptional: false,
  async onAuth(auth, session, callback) {
    try {
      // Find user by email
      const user = await User.findOne({ where: { email: auth.username } });
      if (!user) {
        return callback(new Error('Invalid username or password'));
      }

      // Compare password
      const isPasswordValid = await bcrypt.compare(
        auth.password,
        user.password
      );
      if (!isPasswordValid) {
        return callback(new Error('Invalid username or password'));
      }

      return callback(null, { user: auth.username });
    } catch (error) {
      return callback(new Error('Authentication failed'));
    }
  },
  onData(stream, session, callback) {
    simpleParser(stream, {}, (err, parsed) => {
      if (err) {
        console.error('Error parsing email:', err);
      } else {
        console.log('Email received:', parsed);
      }
      callback(null, 'Message accepted');
    });
  },
});

server.listen(port, () => {
  console.log(`SMTP server listening on port ${port}`);
});

// Handle the EADDRINUSE error
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use`);
    process.exit(1);
  } else {
    throw err;
  }
});
