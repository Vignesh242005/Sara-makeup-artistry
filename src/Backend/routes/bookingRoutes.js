import express from "express";
import Booking from "../models/Booking.js";
import User from "../models/User.js";
import { authenticateUser, authorizeAdmin } from "../middleware/authMiddleware.js";
import { sendBookingReceivedEmail, sendBookingConfirmedEmail } from "../utils/email.js";
const router = express.Router();

// Create new booking (user must be logged in)
router.post("/", authenticateUser, async (req, res) => {
  try {
    const { eventDate, preferredArtist } = req.body;

    // Check if artist already booked on selected date
    const existingBooking = await Booking.findOne({ eventDate, preferredArtist });
    if (existingBooking) {
      return res.status(400).json({ message: "This artist is already booked on the selected date." });
    }

    const bookingData = { ...req.body, user: req.user.userId };
    const booking = new Booking(bookingData);
    await booking.save();

    // Fetch user's email to send booking received email
    const user = await User.findById(req.user.userId);
    if (user && user.email) {
      await sendBookingReceivedEmail(user.email, booking);
    }

    res.status(201).json({ message: "Booking created", booking });
  } catch (err) {
    console.error("Error creating booking:", err);
    res.status(500).json({ message: "Error creating booking" });
  }
});

// Get all bookings (admin only)
router.get("/", authenticateUser, authorizeAdmin, async (req, res) => {
  try {
    const bookings = await Booking.find().populate("user", "name email");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

// Update booking (admin only)
router.put("/:id", authenticateUser, authorizeAdmin, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    const previousStatus = booking.status;
    Object.assign(booking, req.body);
    await booking.save();

    // Fetch user's email for booking confirmation email
    const user = await User.findById(booking.user);

    // Send confirmation email only if status changed to "Confirmed"
    if (
      req.body.status &&
      req.body.status === "Confirmed" &&
      previousStatus !== "Confirmed" &&
      user &&
      user.email
    ) {
      await sendBookingConfirmedEmail(user.email, booking);
    }

    res.json({ message: "Booking updated", booking });
  } catch (err) {
    res.status(500).json({ message: "Error updating booking" });
  }
});

// Delete booking (admin only)
router.delete("/:id", authenticateUser, authorizeAdmin, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting booking" });
  }
});

// New route: Get bookings pending feedback for logged-in user
router.get("/pending-feedback", authenticateUser, async (req, res) => {
  try {
    const today = new Date();

    const pendingBookings = await Booking.find({
      user: req.user.userId,
      eventDate: { $lt: today },
      feedbackGiven: false,
    }).sort({ eventDate: -1 });

    res.json(pendingBookings);
  } catch (err) {
    console.error("Error fetching pending feedback bookings:", err);
    res.status(500).json({ message: "Error fetching pending feedback bookings" });
  }
});

export default router;
