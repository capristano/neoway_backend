const transporter = require('../config/mailer');
const sgMail = require('../config/sendgridMailer');
require('dotenv').config();

exports.sendEmail = async (req, res) => {
  const { to, subject, text, html } = req.body;

  const msg = {
    // from: 'no-reply@mylastwish.com',
    // using this email because of our register in Sendgrid
    // need to create a proper email
    from: 'cleiton.capristano@gmail.com',
    to,
    subject,
    text,
    html,
  };

  try {
    if (process.env.OWN_SMTP_ENABLED === 'true') {
      const info = await transporter.sendMail(msg);
      // console.log('Email sent:', info.response);
      res.status(200).json({ message: 'Email sent successfully', info });
    } else {
      const response = await sgMail.send(msg);
      // console.log('Email sent:', response);
      res.status(200).json({ message: 'Email sent successfully', response });
    }
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Error sending email', error });
  }
};
