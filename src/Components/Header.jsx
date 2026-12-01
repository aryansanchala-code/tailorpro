import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`hd ${scrolled ? "hd-scrolled" : ""}`}>
      <div className="hd-bar">

        <Link to="/" className="hd-logo" onClick={close}>
          <span className="hd-logo-icon">✂️</span>
          <span className="hd-logo-text">
            Tailor<b>Pro</b>
          </span>
        </Link>

        <nav className={`hd-menu ${open ? "hd-open" : ""}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/about" onClick={close}>About</NavLink>
          <NavLink to="/services" onClick={close}>Services</NavLink>
          <NavLink to="/contact" onClick={close}>Contact</NavLink>

          <Link
            to="/contact"
            className="hd-cta hd-cta-mobile"
            onClick={close}
          >
            Book Now
          </Link>
        </nav>

        <div className="hd-right">

          <a href="tel:+919876543210" className="hd-call">
            📞 +91 98765 43210
          </a>

          <Link to="/contact" className="hd-cta hd-cta-desktop">
            Book Now
          </Link>

          <button
            className={`hd-burger ${open ? "hd-burger-active" : ""}`}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;