import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },  // Reference logged-in user
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String },
  pincode: { type: String, required: true },
  district: { type: String, required: true },
  eventType: { type: String, required: true },
  eventDate: { type: Date, required: true },
  eventTime: { type: String, required: true },
  people: { type: Number },
  preferredArtist: { type: String, required: true },
  specialRequests: { type: String },
  status: { type: String, enum: ["Pending", "Confirmed"], default: "Pending" },

  // New field: Track if feedback has been submitted for this booking
  feedbackGiven: { type: Boolean, default: false },

}, { timestamps: true });

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
