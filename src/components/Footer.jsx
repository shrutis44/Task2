import { Link } from 'react-router-dom';
import { LuHotel, LuMail, LuPhone, LuMapPin } from 'react-icons/lu';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-brand">
            <LuHotel />
            <span>StayScape</span>
          </div>
          <p className="footer-tagline">
            Your trusted companion for discovering the perfect hotel stays across India.
            Explore 500+ curated hotels with verified ratings and the best prices.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/hotels">Browse Hotels</Link>
            <Link to="/hotels?order_by=-rating">Top Rated</Link>
          </div>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <div className="footer-contact-item">
            <LuMail />
            <span>hello@stayscape.com</span>
          </div>
          <div className="footer-contact-item">
            <LuPhone />
            <span>+91 98765 43210</span>
          </div>
          <div className="footer-contact-item">
            <LuMapPin />
            <span>Mumbai, India</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} StayScape. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
