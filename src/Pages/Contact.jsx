import { useState } from "react";

const WHATSAPP_NUMBER = "919876543210"; // Change to your WhatsApp number

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Custom Suit",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && !/^\d*$/.test(value)) {
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSent(false);
  };

  const validate = () => {
    const err = {};

    if (!form.name.trim()) {
      err.name = "Please enter your name.";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      err.phone = "Please enter a valid 10-digit mobile number.";
    }

    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const err = validate();
    setErrors(err);

    if (Object.keys(err).length > 0) {
      return;
    }

    const text = encodeURIComponent(
      `Hello TailorPro!

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Message: ${form.message || "No message"}`
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );

    setSent(true);

    setForm({
      name: "",
      phone: "",
      service: "Custom Suit",
      message: "",
    });

    setTimeout(() => {
      setSent(false);
    }, 5000);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="tag fade-up">Get In Touch</p>

          <h1 className="fade-up d1">
            Contact <span className="gold-text">Us</span>
          </h1>

          <p className="fade-up d2">
            Appointment book karo athva koi pan prashna puchho.
          </p>
        </div>
      </section>

      <section>
        <div className="container contact-grid">
          <div className="contact-info reveal">
            <h2>
              Let's Stitch <span className="gold-text">Something Great</span>
            </h2>

            <p>
              Amari shop par aavo athva form bharo, amey tarat j sampark karishu.
            </p>

            <div className="info-item">
              <span>📍</span>
              <div>
                <h4>Address</h4>
                <p>Alkapuri, Vadodara, Gujarat</p>
              </div>
            </div>

            <div className="info-item">
              <span>📞</span>
              <div>
                <h4>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="info-item">
              <span>✉️</span>
              <div>
                <h4>Email</h4>
                <p>hello@tailorpro.com</p>
              </div>
            </div>

            <div className="info-item">
              <span>🕘</span>
              <div>
                <h4>Working Hours</h4>
                <p>Mon - Sat: 10AM - 9PM</p>
              </div>
            </div>
          </div>

          <form
            className="form reveal delay-2"
            onSubmit={handleSubmit}
            noValidate
          >
            <h3>Book Appointment</h3>

            <div className="field">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
              />
              {errors.name && <small>{errors.name}</small>}
            </div>

            <div className="field">
              <input
                type="tel"
                name="phone"
                placeholder="Mobile Number"
                maxLength={10}
                value={form.phone}
                onChange={handleChange}
              />
              {errors.phone && <small>{errors.phone}</small>}
            </div>

            <div className="field">
              <select
                name="service"
                value={form.service}
                onChange={handleChange}
              >
                <option>Custom Suit</option>
                <option>Blazer</option>
                <option>Shirt / Trouser</option>
                <option>Blouse</option>
                <option>Lehenga / Gown</option>
                <option>Alteration</option>
              </select>
            </div>

            <div className="field">
              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-gold full">
              Send on WhatsApp
            </button>

            {sent && (
              <p className="success">
                ✅ Thank you! WhatsApp khuli gayu che.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

export default Contact;