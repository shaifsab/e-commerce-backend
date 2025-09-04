const nodemailer = require("nodemailer");

// Function to send email using Gmail's SMTP server
const sendMail = async (email, subject, template, random) => {
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    secure: true,
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASS,
    },
  });

  // Send email with provided details
  await transporter.sendMail({
    from: '"no reply" ChatWeb', // Sender name
    to: email, // Recipient email
    subject: subject, // Email subject
    html: template(random, email), // HTML body of the email
  });
}

module.exports = { sendMail };
