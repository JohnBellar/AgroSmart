require("dotenv").config();
const nodemailer = require("nodemailer");

(async () => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      },
      family: 4 // Force IPv4
    });

    let info = await transporter.sendMail({
      from: process.env.FROM_EMAIL,
      to: process.env.SMTP_USER,  // send test email to yourself
      subject: "AgroSmart Test Email",
      text: "This is a test email from Node.js",
      html: "<b>This is a test email from Node.js</b>"
    });

    console.log("Message sent: %s", info.messageId);
  } catch (err) {
    console.error("Email send error:", err);
  }
})();
