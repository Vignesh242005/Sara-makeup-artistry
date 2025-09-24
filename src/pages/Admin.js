import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Admin.css";

const Admin = () => {
  const [bookings, setBookings] = useState([]);
  const [editingBookingId, setEditingBookingId] = useState(null);
  const [editedBooking, setEditedBooking] = useState({});

  // Retrieve JWT token from localStorage
  const token = localStorage.getItem("token");

  // Fetch all bookings from the backend on component mount
  useEffect(() => {
    fetchBookings();
  }, []);

  // Function to fetch bookings with authorization header
  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(res.data);
    } catch (err) {
      console.error("Failed to fetch bookings", err);
      alert("You must be logged in as admin to access this page.");
    }
  };

  // Initialize editing a booking
  const startEdit = (booking) => {
    setEditingBookingId(booking._id);
    setEditedBooking({ ...booking });
  };

  // Handle changes in inputs when editing booking
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedBooking((prev) => ({ ...prev, [name]: value }));
  };

  // Save changes made to booking
  const saveEdit = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/bookings/${editingBookingId}`,
        editedBooking,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEditingBookingId(null);
      fetchBookings();
    } catch (err) {
      console.error("Failed to update booking", err);
      alert("Failed to update booking.");
    }
  };

  // Cancel editing mode
  const cancelEdit = () => {
    setEditingBookingId(null);
    setEditedBooking({});
  };

  // Confirm booking (change status to "Confirmed")
  const confirmBooking = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/bookings/${id}`,
        { status: "Confirmed" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchBookings();
    } catch (err) {
      console.error("Failed to confirm booking", err);
      alert("Failed to confirm booking.");
    }
  };

  // Delete a booking after confirmation
  const deleteBooking = async (id) => {
    if (window.confirm("Are you sure you want to delete this booking?")) {
      try {
        await axios.delete(`http://localhost:5000/api/bookings/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchBookings();
      } catch (err) {
        console.error("Failed to delete booking", err);
        alert("Failed to delete booking.");
      }
    }
  };

  return (
    <div className="admin-container">
      <h2>Admin Booking Management</h2>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Event Type</th>
            <th>Date</th>
            <th>Time</th>
            <th>People</th>
            <th>Artist</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td>
                {editingBookingId === booking._id ? (
                  <input
                    type="text"
                    name="name"
                    value={editedBooking.name}
                    onChange={handleChange}
                  />
                ) : (
                  booking.name
                )}
              </td>
              <td>
                {editingBookingId === booking._id ? (
                  <input
                    type="tel"
                    name="mobile"
                    value={editedBooking.mobile}
                    onChange={handleChange}
                  />
                ) : (
                  booking.mobile
                )}
              </td>
              <td>{booking.email}</td>
              <td>
                {editingBookingId === booking._id ? (
                  <select
                    name="eventType"
                    value={editedBooking.eventType}
                    onChange={handleChange}
                  >
                    <option>Marriage</option>
                    <option>Engagement</option>
                    <option>Modelling</option>
                    <option>Naming Ceremony</option>
                    <option>Birthday</option>
                    <option>Baby Shower</option>
                    <option>Corporate Event</option>
                  </select>
                ) : (
                  booking.eventType
                )}
              </td>
              <td>
                {editingBookingId === booking._id ? (
                  <input
                    type="date"
                    name="eventDate"
                    value={editedBooking.eventDate.slice(0, 10)}
                    onChange={handleChange}
                  />
                ) : (
                  new Date(booking.eventDate).toLocaleDateString()
                )}
              </td>
              <td>
                {editingBookingId === booking._id ? (
                  <select
                    name="eventTime"
                    value={editedBooking.eventTime}
                    onChange={handleChange}
                  >
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                  </select>
                ) : (
                  booking.eventTime
                )}
              </td>
              <td>
                {editingBookingId === booking._id ? (
                  <input
                    type="number"
                    name="people"
                    value={editedBooking.people}
                    onChange={handleChange}
                  />
                ) : (
                  booking.people
                )}
              </td>
              <td>
                {editingBookingId === booking._id ? (
                  <select
                    name="preferredArtist"
                    value={editedBooking.preferredArtist}
                    onChange={handleChange}
                  >
                    <option>Sara</option>
                    <option>Anita</option>
                    <option>Priya</option>
                    <option>Kavya</option>
                    <option>Divya</option>
                    <option>Lakshmi</option>
                  </select>
                ) : (
                  booking.preferredArtist
                )}
              </td>
              <td>{booking.status || "Pending"}</td>
              <td>
                {editingBookingId === booking._id ? (
                  <>
                    <button className="btn save" onClick={saveEdit}>
                      Save
                    </button>
                    <button className="btn cancel" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    {booking.status !== "Confirmed" && (
                      <button
                        className="btn confirm"
                        onClick={() => confirmBooking(booking._id)}
                      >
                        Confirm
                      </button>
                    )}
                    <button
                      className="btn edit"
                      onClick={() => startEdit(booking)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn delete"
                      onClick={() => deleteBooking(booking._id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
          {bookings.length === 0 && (
            <tr>
              <td colSpan="10" style={{ textAlign: "center" }}>
                No bookings found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Admin;
