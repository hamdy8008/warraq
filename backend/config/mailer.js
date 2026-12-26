const nodemailer = require("nodemailer");

// Ethereal is a fake email service for testing.
// The email appears in the Ethereal inbox, not in the real user's inbox.
const sendWelcomeMail = (email, name) => {
  // if the email data is not in .env, skip it so register still works
  if (!process.env.EMAIL_USER) {
    console.log("Email is not configured, welcome mail skipped");
    return;
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Welcome to Warraq",
    text: `Hi ${name}, your account is ready. What are you reading now?`,
  };

  // the callback runs after the mail is sent (or failed)
  transporter.sendMail(mailOptions, (err) => {
    if (err) {
      console.log("Email error:", err.message);
    } else {
      console.log("Welcome email sent to", email);
    }
  });
};

module.exports = sendWelcomeMail;
