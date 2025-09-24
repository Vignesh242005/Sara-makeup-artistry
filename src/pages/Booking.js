// src/pages/Booking.js
import React, { useState, useEffect } from "react";
import axios from "axios";  // Import axios to make HTTP requests
import { useNavigate } from "react-router-dom";
import "./Booking.css";

const Booking = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "", // autofilled from token storage
    address: "",
    pincode: "",
    district: "",
    eventType: "",
    eventDate: "",
    eventTime: "",
    people: "",
    specialRequests: "",
    preferredArtist: "",
  });

  const [bookedArtists, setBookedArtists] = useState([]);
  const [pendingFeedbacks, setPendingFeedbacks] = useState([]);
  const navigate = useNavigate();

  // Autofill email
  useEffect(() => {
    const loggedInEmail = localStorage.getItem("userEmail");
    if (loggedInEmail) {
      setFormData((prev) => ({ ...prev, email: loggedInEmail }));
    }
  }, []);

  // Fetch booked artists when eventDate changes
  useEffect(() => {
    if (formData.eventDate) {
      fetchBookedArtists(formData.eventDate);
    } else {
      setBookedArtists([]); // clear if date cleared
    }
  }, [formData.eventDate]);

  // Fetch pending feedback bookings for notification
  useEffect(() => {
    const fetchPendingFeedbacks = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get("http://localhost:5000/api/bookings/pending-feedback", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPendingFeedbacks(res.data);
      } catch (error) {
        console.error("Failed to fetch pending feedbacks", error);
      }
    };
    fetchPendingFeedbacks();
  }, []);

  const fetchBookedArtists = async (date) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/api/bookings?eventDate=${date}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const artists = res.data.map((booking) => booking.preferredArtist);
      setBookedArtists(artists);
    } catch (error) {
      console.error("Failed to fetch booked artists", error);
      setBookedArtists([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("You must be logged in to book an appointment.");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/bookings",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Your booking has been submitted!");
      setFormData({
        name: "",
        mobile: "",
        email: formData.email, // retain autofill email
        address: "",
        pincode: "",
        district: "",
        eventType: "",
        eventDate: "",
        eventTime: "",
        people: "",
        specialRequests: "",
        preferredArtist: "",
      });
      setBookedArtists([]); // clear booked artists on submit
    } catch (error) {
      alert(
        "Failed to submit booking: " +
        (error.response?.data?.message || error.message)
      );
    }
  };

  const allArtists = [
    "Sara",
    "Anita",
    "Priya",
    "Kavya",
    "Divya",
    "Lakshmi",
  ];

  const minDate = new Date().toISOString().split("T")[0]; // today’s date in yyyy-mm-dd

  return (
    <div className="booking-container">
      <h2 className="booking-title">Book Your Appointment</h2>

      {/* Feedback pending notification */}
      {pendingFeedbacks.length > 0 && (
        <div 
          className="feedback-notification" 
          style={{ 
            backgroundColor: "#fffae6", 
            padding: "10px", 
            marginBottom: "15px", 
            cursor: "pointer",
            border: "1px solid #ffe58f",
            borderRadius: "5px",
            fontWeight: "bold",
          }}
          onClick={() => navigate("/feedback")}
          title="Click to provide feedback"
        >
          ⚠️ You have {pendingFeedbacks.length} pending feedback{pendingFeedbacks.length > 1 ? "s" : ""}. Please provide your feedback.
        </div>
      )}

      <form onSubmit={handleSubmit} className="booking-form">

        <label>Name<span style={{color: "red"}}>*</span></label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />

        <label>Mobile Number<span style={{color: "red"}}>*</span></label>
        <input type="tel" name="mobile" value={formData.mobile} onChange={handleChange} required />

        <label>Email<span style={{color: "red"}}>*</span></label>
        <input type="email" name="email" value={formData.email} readOnly required />

        <label>Address</label>
        <textarea name="address" value={formData.address} onChange={handleChange}></textarea>

        <label>Pincode<span style={{color: "red"}}>*</span></label>
        <input type="text" name="pincode" value={formData.pincode} onChange={handleChange} required />

        <label>District<span style={{color: "red"}}>*</span></label>
        <input type="text" name="district" value={formData.district} onChange={handleChange} required />

        <label>Event Type<span style={{color: "red"}}>*</span></label>
        <select name="eventType" value={formData.eventType} onChange={handleChange} required>
          <option value="">--Select--</option>
          <option value="Marriage">Marriage</option>
          <option value="Engagement">Engagement</option>
          <option value="Modelling">Modelling</option>
          <option value="Naming Ceremony">Naming Ceremony</option>
          <option value="Birthday">Birthday</option>
          <option value="Baby Shower">Baby Shower</option>
          <option value="Corporate Event">Corporate Event</option>
        </select>

        <label>Event Date<span style={{color: "red"}}>*</span></label>
        <input
          type="date"
          name="eventDate"
          value={formData.eventDate}
          onChange={handleChange}
          required
          min={minDate} // disallow past date
        />

        <label>Event Time Slot<span style={{color: "red"}}>*</span></label>
        <select name="eventTime" value={formData.eventTime} onChange={handleChange} required>
          <option value="">--Select--</option>
          <option value="Morning">Morning</option>
          <option value="Afternoon">Afternoon</option>
          <option value="Evening">Evening</option>
        </select>

        <label>Number of People</label>
        <input type="number" name="people" value={formData.people} onChange={handleChange} />

        <label>Preferred Artist<span style={{color: "red"}}>*</span></label>
        <select name="preferredArtist" value={formData.preferredArtist} onChange={handleChange} required>
          <option value="">--Select--</option>
          {allArtists
            .filter((artist) => !bookedArtists.includes(artist))
            .map((artist) => (
              <option key={artist} value={artist}>
                {artist}
              </option>
            ))}
        </select>

        <label>Special Requests</label>
        <textarea name="specialRequests" value={formData.specialRequests} onChange={handleChange}></textarea>

        <button type="submit" className="submit-btn">Submit Booking</button>
      </form>
    </div>
  );
};

export default Booking;
