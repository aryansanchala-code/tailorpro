import { useState } from "react";

const WHATSAPP_NUMBER = "919876543210";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Custom Suit",
    message: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && !/^\d*$/.test(value)) return;

    setForm({ ...form, [name]: value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const message = encodeURIComponent(
      `Hello TailorPro!

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Message: ${form.message || "No message"}`
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank"
    );

    setForm({
      name: "",
      phone: "",
      service: "Custom Suit",
      message: ""
    });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">WE WOULD LOVE TO HEAR FROM YOU</p>
          <h1>Get In <span>Touch</span></h1>
          <p>Let's discuss your next perfect outfit.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container contact-grid">

          <div className="contact-info">
            <p className="eyebrow">CONTACT DETAILS</p>
            <h2>Let's Create<br /><span>Something Great.</span></h2>

            <p>
              Have a question or want to book an appointment?
              Send us a message. We would be happy to help.
            </p>

            <div className="contact-detail">
              <span>📍</span>
              <div>
                <h4>Our Location</h4>
                <p>Alkapuri, Vadodara, Gujarat</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>📞</span>
              <div>
                <h4>Call Us</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>✉</span>
              <div>
                <h4>Email</h4>
                <p>hello@tailorpro.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <span>◷</span>
              <div>
                <h4>Working Hours</h4>
                <p>Monday - Saturday: 10 AM - 9 PM</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Book An Appointment</h3>
            <p>Fill in your details and connect with us on WhatsApp.</p>

            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
            />

            <label>Mobile Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="10-digit mobile number"
              maxLength={10}
              value={form.phone}
              onChange={handleChange}
            />

            <label>Select Service</label>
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

            <label>Your Message</label>
            <textarea
              name="message"
              rows="4"
              placeholder="Tell us about your requirements..."
              value={form.message}
              onChange={handleChange}
            />

            {error && <p className="form-error">{error}</p>}

            <button type="submit" className="btn btn-gold form-submit">
              Send Message on WhatsApp ↗
            </button>
          </form>

        </div>
      </section>
    </>
  );
}

export default Contact;