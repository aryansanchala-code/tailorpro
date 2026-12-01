import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* Logo and Description */}
        <div>
          <div className="ft-logo">
            <span className="hd-logo-icon">✂️</span>
            <span className="hd-logo-text">
              Tailor<b>Pro</b>
            </span>
          </div>

          <p className="footer-text">
            Perfect fitting, premium fabrics and timeless style.
            Tamari personality ne perfect fit aapiye chhiye.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4>Services</h4>
          <ul>
            <li>Suit & Blazer</li>
            <li>Shirt & Trouser</li>
            <li>Blouse & Lehenga</li>
            <li>Alteration</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4>Contact</h4>
          <ul>
            <li>📍 Vadodara, Gujarat</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ hello@tailorpro.com</li>
            <li>🕘 Mon - Sat: 10AM - 9PM</li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} TailorPro. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;