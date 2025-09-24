import { Link } from 'react-router-dom';
import instagramIcon from '../assets/insta.svg';
import whaticon from '../assets/what.svg';
import call from '../assets/call.png'
import location from '../assets/loaction.png'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/feedback">Feedback</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="https://www.instagram.com/sara_makeover_official/?igsh=MWJ1cnEyZ2N1anh5aA%3D%3D#" target="_blank" rel="noopener noreferrer">
            <img src={instagramIcon} alt="Instagram" className="social-icon" /> Instagram
            </a>
            <a href="https://whatsapp.com" target="_blank" rel="noopener noreferrer">
            <img src={whaticon} alt="Whatsapp" className="social-icon" /> WhatsApp
            </a>
            <a><img src={call} alt="call" className="social-icon" />+91-1111111111</a>
          </div>
        </div>
        <div className="footer-address">
          <h3>Address</h3>
          <p><img src={location} alt="Location" className="social-icon" />Murugan Kovil Street, Kodeeswaran Nagar, Tirunelveli, Tamil Nadu 627006</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Copyright &copy; SARA MAKEUP ARTISTRY</p>
        <p>Designed by Vignesh</p>
      </div>
    </footer>
  );
}

export default Footer;