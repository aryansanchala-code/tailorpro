import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-grid">

          <div className="footer-about">
            <Link to="/" className="logo footer-logo">
              TAILOR<span>PRO.</span>
            </Link>

            <p>
              Crafting confidence through premium tailoring.
              Your style, our craftsmanship.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/gallery">Gallery</Link>
          </div>

          <div>
            <h4>Our Services</h4>
            <Link to="/services">Custom Suits</Link>
            <Link to="/services">Blazers</Link>
            <Link to="/services">Women's Wear</Link>
            <Link to="/services">Alterations</Link>
          </div>

          <div>
            <h4>Contact</h4>
            <p>Alkapuri, Vadodara, Gujarat</p>
            <p>+91 98765 43210</p>
            <p>hello@tailorpro.com</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} TailorPro. All Rights Reserved.</p>
          <p>Designed with ♡ for style.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;