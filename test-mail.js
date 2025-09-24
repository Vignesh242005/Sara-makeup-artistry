const nodemailer = require('nodemailer');
require('dotenv').config({ path: 'src/Backend/.env' });

console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS is set?", !!process.env.EMAIL_PASS);

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

(async () => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "SMTP Test Email",
      text: "Hello, this is a test email from SMTP setup.",
    });
    console.log("Test email sent:", info.messageId);
  } catch (err) {
    console.error("Failed to send test email:", err);
  }
})();
