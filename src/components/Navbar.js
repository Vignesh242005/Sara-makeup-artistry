import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/saralogo.png";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userRole");
    navigate("/login");
    setIsMenuOpen(false);
  };

  return (
    <nav>
      <div className="nav-brand">
        <img src={logo} alt="Sara Makeover Logo" className="nav-logo" />
        <span className="makeover-text">SARA MAKEUP ARTISTRY</span>
      </div>
      <button className="hamburger" onClick={toggleMenu}>
        ☰
      </button>
      <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
        <li>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" onClick={() => setIsMenuOpen(false)}>
            About
          </Link>
        </li>
        <li>
          <Link to="/feedback" onClick={() => setIsMenuOpen(false)}>
            Feedback
          </Link>
        </li>
        <li>
          <Link to="/gallery" onClick={() => setIsMenuOpen(false)}>
            Gallery
          </Link>
        </li>
        <li>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
            Contact Us
          </Link>
        </li>

        {/* Show Login if not logged in */}
        {!isLoggedIn && (
          <li>
            <Link to="/login" onClick={() => setIsMenuOpen(false)}>
              Login
            </Link>
          </li>
        )}

        {/* Show Booking and Logout as a link if logged in */}
        {isLoggedIn && (
          <>
            <li>
              <Link to="/booking" onClick={() => setIsMenuOpen(false)}>
                Booking
              </Link>
            </li>
            <li>
              <Link
                to="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleLogout();
                }}
                className="logout-link"
              >
                Logout
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
