// src/pages/Feedback.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Feedback.css"; // You can create this for styling
import FeedbackList from "../components/FeedbackList";

const Feedback = () => {
  const [pendingBookings, setPendingBookings] = useState([]);
  const [selectedBookingId, setSelectedBookingId] = useState("");
  const [feedbackText, setFeedbackText] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [allFeedbacks, setAllFeedbacks] = useState([]);

  const token = localStorage.getItem("token");

  // Fetch bookings pending feedback on mount (login required)
  useEffect(() => {
    const fetchPending = async () => {
      try {
        if (!token) return;
        const res = await axios.get("http://localhost:5000/api/bookings/pending-feedback", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPendingBookings(res.data);
        // Auto-select first booking if any
        if (res.data.length > 0) setSelectedBookingId(res.data[0]._id);
      } catch (err) {
        console.error("Failed to fetch pending bookings", err);
      }
    };

    fetchPending();
  }, [token]);

  // Fetch all feedbacks to display (public, no auth header)
  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/feedback/all");
        setAllFeedbacks(res.data);
      } catch (err) {
        console.error("Failed to fetch feedbacks", err);
      }
    };

    fetchFeedbacks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!selectedBookingId) {
      setError("Please select a booking to submit feedback");
      return;
    }
    if (!feedbackText.trim()) {
      setError("Feedback cannot be empty");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/feedback",
        { bookingId: selectedBookingId, feedbackText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage("Feedback submitted successfully!");
      setFeedbackText("");

      // Refresh pending bookings and all feedbacks (both login required)
      const pendRes = await axios.get("http://localhost:5000/api/bookings/pending-feedback", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPendingBookings(pendRes.data);
      if (pendRes.data.length > 0) setSelectedBookingId(pendRes.data[0]._id);
      else setSelectedBookingId("");

      const feedbackRes = await axios.get("http://localhost:5000/api/feedback/all");
      setAllFeedbacks(feedbackRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit feedback");
    }
  };

  return (
    <div className="feedback-container">
      <h2>Submit Your Feedback</h2>

      {pendingBookings.length === 0 && <p>No pending feedback at the moment.</p>}

      {pendingBookings.length > 0 && (
        <form onSubmit={handleSubmit} className="feedback-form">
          <label>Select Booking</label>
          <select
            value={selectedBookingId}
            onChange={(e) => setSelectedBookingId(e.target.value)}
            required
          >
            {pendingBookings.map((booking) => (
              <option key={booking._id} value={booking._id}>
                Event: {new Date(booking.eventDate).toLocaleDateString()} - {booking.eventType}
              </option>
            ))}
          </select>

          <label>Your Feedback</label>
          <textarea
            rows="5"
            value={feedbackText}
            onChange={(e) => setFeedbackText(e.target.value)}
            placeholder="Type your feedback here..."
            required
          ></textarea>

          <button type="submit">Submit Feedback</button>
          {message && <p className="success-msg">{message}</p>}
          {error && <p className="error-msg">{error}</p>}
        </form>
      )}

      <h2>All Feedbacks</h2>
      <FeedbackList feedbacks={allFeedbacks} />
    </div>
  );
};

export default Feedback;
