import express from "express";
import Feedback from "../models/Feedback.js";
import Booking from "../models/Booking.js";
import { authenticateUser } from "../middleware/authMiddleware.js";

const router = express.Router();

// Submit feedback for a booking (login required)
router.post("/", authenticateUser, async (req, res) => {
  try {
    const { bookingId, feedbackText } = req.body;
    const userId = req.user.userId;

    if (!bookingId || !feedbackText) {
      return res.status(400).json({ message: "Booking ID and feedback text are required" });
    }

    const booking = await Booking.findOne({ _id: bookingId, user: userId });
    if (!booking) {
      return res.status(404).json({ message: "Booking not found or unauthorized" });
    }

    const existingFeedback = await Feedback.findOne({ booking: bookingId, user: userId });
    if (existingFeedback) {
      return res.status(400).json({ message: "Feedback already submitted for this booking" });
    }

    const feedback = new Feedback({
      user: userId,
      booking: bookingId,
      feedbackText,
    });

    await feedback.save();

    booking.feedbackGiven = true;
    await booking.save();

    res.status(201).json({ message: "Feedback submitted successfully", feedback });
  } catch (err) {
    console.error("Error submitting feedback:", err);
    res.status(500).json({ message: "Server error submitting feedback" });
  }
});

// Get all feedbacks (public, no login required)
router.get("/all", async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate("user", "name")
      .populate("booking", "eventDate")
      .sort({ createdAt: -1 });

    res.json(feedbacks);
  } catch (err) {
    console.error("Error fetching feedbacks:", err);
    res.status(500).json({ message: "Server error fetching feedbacks" });
  }
});

export default router;
