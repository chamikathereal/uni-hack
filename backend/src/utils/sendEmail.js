const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // 1. Create a transporter (using Gmail as an example)
  // Ideally, use environment variables for these credentials
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER, // Your email
      pass: process.env.EMAIL_PASS, // Your App Password (not normal password)
    },
  });

  // 2. Define email options
  const mailOptions = {
    from: `"Uni-Hack Team" <${process.env.EMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    html: options.message,
  };

  // 3. Send email
  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;