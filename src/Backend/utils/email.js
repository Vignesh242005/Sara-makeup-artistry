import nodemailer from "nodemailer";

const createTransporter = () =>
  nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

export const sendBookingReceivedEmail = async (to, booking) => {
  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject: "Your Booking Request Received",
      text: `Dear ${booking.name},\n\nYour booking for ${booking.eventType} on ${new Date(booking.eventDate).toLocaleDateString()} is received. We'll notify you once confirmed.`,
    });
    console.log(`Booking received email sent to ${to}`);
  } catch (error) {
    console.error("Failed to send booking received email:", error);
  }
};

export const sendBookingConfirmedEmail = async (to, booking) => {
  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to,
      subject: "Your Booking is Confirmed",
      text: `Dear ${booking.name},\n\nCongratulations! Your booking for ${booking.eventType} on ${new Date(booking.eventDate).toLocaleDateString()} is confirmed.\n\nLooking forward to serving you!`,
    });
    console.log(`Booking confirmed email sent to ${to}`);
  } catch (error) {
    console.error("Failed to send booking confirmed email:", error);
  }
};
