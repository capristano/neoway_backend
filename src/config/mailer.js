const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: 'localhost',
  port: process.env.SMTP_SERVER_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.USER_EMAIL,
    pass: process.env.USER_PASS,
  },
  // to ignore self-signed certificates so I can test it with Jest
  tls: {
    rejectUnauthorized: false,
  },
});

module.exports = transporter;
