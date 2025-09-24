// utils/sendOTPEmail.js
import nodemailer from "nodemailer";

export const sendOTPEmail = async (email, otp) => {
  try {
    // Create reusable transporter object using SMTP transport (Gmail example)
    const transporter = nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER,       // Your Gmail address
        pass: process.env.EMAIL_PASS        // Your Gmail App Password
      },
    });

    // Email options
    const mailOptions = {
      from: `"Your App Name" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "OTP Verification Code",
      text: `Your OTP verification code is: ${otp}\nThis code will expire in 10 minutes.`,
    };

    // Send email
    await transporter.sendMail(mailOptions);
    console.log(`OTP email sent to ${email}`);
  } catch (error) {
    console.error("Error sending OTP email:", error);
    throw new Error("Failed to send OTP email");
  }
};
