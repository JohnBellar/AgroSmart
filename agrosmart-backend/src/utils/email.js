require("dotenv").config(); // Add this first line

const nodemailer = require("nodemailer");

console.log(
  "SMTP_HOST:", process.env.SMTP_HOST,
  "SMTP_PORT:", process.env.SMTP_PORT,
  "SMTP_USER:", process.env.SMTP_USER,
  "SMTP_PASS:", process.env.SMTP_PASS ? "******" : undefined
);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },
  family: 4
});

async function sendEmail(opts) {
  const msg = {
    from: process.env.FROM_EMAIL,
    to: opts.to,
    subject: opts.subject,
    text: opts.text,
    html: opts.html
  };
  return transporter.sendMail(msg);
}

module.exports = { sendEmail };
