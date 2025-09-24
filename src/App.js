import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Feedback from "./pages/Feedback";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Booking from "./pages/Booking";
import Admin from "./pages/Admin";
import VerifyOtp from "./pages/VerifyOtp";
import PrivateRoute from "./components/private";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <Router>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <div style={{ flex: "1 0 auto" }}>
          <Routes>
  {/* Public routes */}
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/feedback" element={<Feedback />} />
  <Route path="/gallery" element={<Gallery />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/signup" element={<Signup />} />
  <Route path="/login" element={<Login />} />
  <Route path="/verify-otp" element={<VerifyOtp />} /> {/* Added here */}

  {/* Protected user route */}
  <Route element={<PrivateRoute />}>
    <Route path="/booking" element={<Booking />} />
  </Route>

  {/* Protected admin route */}
  <Route element={<AdminRoute />}>
    <Route path="/admin" element={<Admin />} />
  </Route>
</Routes>

        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
