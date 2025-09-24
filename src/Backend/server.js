import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import feedbackRoutes from "./routes/feedbackRoutes.js"
import authRoutes from "./routes/authRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";

dotenv.config({ path: "./.env" });
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB with options and event listeners
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

mongoose.connection.on("connected", () => {
  console.log("Mongoose connected to DB");
});

mongoose.connection.on("error", (err) => {
  console.error("Mongoose connection error:", err);
});

mongoose.connection.on("disconnected", () => {
  console.warn("Mongoose disconnected");
});

// Routes
app.use("/api/auth", authRoutes);            // Auth routes (signup/login)
app.use("/api/bookings", bookingRoutes);     // Booking routes (protected inside)
app.use("/api/feedback", feedbackRoutes);
// Basic root route
app.get("/", (req, res) => {
  res.send("API running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
