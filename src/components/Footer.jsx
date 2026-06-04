import "../styles/newsletter.css";
import { FaInstagram, FaLinkedinIn, FaYoutube, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__col">
          <h4>Company</h4>
          <a href="#">Home</a>
          <a href="#">Studio</a>
          <a href="#">Service</a>
          <a href="#">Blog</a>
        </div>

        <div className="footer__col">
          <h4>Terms & Policies</h4>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Explore</a>
          <a href="#">Accessibility</a>
        </div>

        <div className="footer__col">
          <h4>Follow Us</h4>
          <div className="footer__social-links">
            <a href="#">
              <FaInstagram /> Instagram
            </a>
            <a href="#">
              <FaLinkedinIn /> LinkedIn
            </a>
            <a href="#">
              <FaYoutube /> YouTube
            </a>
            <a href="#">
              <FaTwitter /> Twitter
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <p>1496a Flatsmith, STE 20</p>
          <p>Chicago, IL 63867</p>
          <p>(123) 466099000</p>
          <p>Info@elementum.com</p>
        </div>
      </div>

      <div className="footer__bottom">
        <span className="footer__logo-small">Elementum</span>
        <p>©2023 Elementum. All rights reserved.</p>
      </div>
    </footer>
  );
}
