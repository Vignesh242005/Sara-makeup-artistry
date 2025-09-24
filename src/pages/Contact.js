import { FaInstagram, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'; // Import icons

function Contact() {
  // State for form inputs
  

  // Handle form input changes
  

  // Handle form submission (log to console since form submission is not allowed)
  

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>

      {/* Contact Details Section */}
      <div className="contact-details">
        <div className="contact-item">
          <FaPhone className="contact-icon" />
          <p>
            <a href="tel:+919876543210">+91 98765 43210</a>
          </p>
        </div>
        <div className="contact-item">
          <FaMapMarkerAlt className="contact-icon" />
          <p>
            Murugan Kovil Street, Kodeeswaran Nagar, Tirunelveli, Tamil Nadu 627006
            <br />
            <a
              href="https://www.openstreetmap.org/?mlat=8.718726&mlon=77.673804#map=15/8.718726/77.673804"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Map
            </a>
          </p>
        </div>
        <div className="contact-item">
          <FaEnvelope className="contact-icon" />
          <p>
            <a href="mailto:contact@saramakeover.com">contact@saramakeover.com</a>
          </p>
        </div>
        <div className="contact-item">
          <FaInstagram className="contact-icon" />
          <p>
            <a href="https://www.instagram.com/sara_makeover_official/?igsh=MWJ1cnEyZ2N1anh5aA%3D%3D#" target="_blank" rel="noopener noreferrer">
              @sara_makeover_official
            </a>
          </p>
        </div>
      </div>

      
        </div>
  );
}

export default Contact;