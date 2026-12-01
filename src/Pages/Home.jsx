import { Link } from "react-router-dom";

function Home() {
  const services = [
    {
      icon: "✂",
      title: "Custom Tailoring",
      text: "Perfectly tailored outfits designed around your style."
    },
    {
      icon: "♢",
      title: "Premium Suits",
      text: "Elegant suits crafted with precision and quality."
    },
    {
      icon: "◇",
      title: "Alterations",
      text: "Expert fitting and alteration for your perfect look."
    }
  ];

  const testimonials = [
    {
      name: "Rahul Patel",
      text: "Excellent fitting and premium quality. Truly professional tailoring."
    },
    {
      name: "Amit Shah",
      text: "Amazing service and attention to every small detail."
    },
    {
      name: "Neha Patel",
      text: "Beautiful designs and perfect fitting. Highly recommended."
    }
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="container hero-content">
          <p className="eyebrow">THE ART OF PERFECT FIT</p>

          <h1>
            WEAR YOUR
            <br />
            <span>CONFIDENCE.</span>
          </h1>

          <p className="hero-description">
            Experience the art of premium tailoring.
            Crafted with precision, designed for you.
          </p>

          <div className="hero-buttons">
            <Link to="/services" className="btn btn-gold">
              Explore Services ↗
            </Link>

            <Link to="/about" className="btn btn-outline">
              Discover More
            </Link>
          </div>
        </div>

        <div className="hero-bottom">
          <span>EST. WITH PASSION</span>
          <span>CRAFTED FOR YOU</span>
        </div>
      </section>

      <section className="intro section-padding">
        <div className="container intro-grid">

          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85"
              alt="Professional tailoring"
            />
            <div className="image-label">
              <strong>100%</strong>
              <span>Perfect Fit</span>
            </div>
          </div>

          <div className="intro-content">
            <p className="eyebrow">WELCOME TO TAILORPRO</p>

            <h2>
              Style Is Personal.
              <br />
              <span>So Is Our Craft.</span>
            </h2>

            <p>
              At TailorPro, we believe every outfit should tell your story.
              Our focus is on quality craftsmanship, perfect fitting and
              timeless style.
            </p>

            <p>
              From everyday essentials to special occasion outfits,
              we bring your fashion ideas to life.
            </p>

            <Link to="/about" className="text-link">
              Discover Our Story ↗
            </Link>
          </div>

        </div>
      </section>

      <section className="services-section section-padding">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">WHAT WE DO</p>
            <h2>Our Expert <span>Services</span></h2>
            <p>Craftsmanship that makes every outfit special.</p>
          </div>

          <div className="service-grid">
            {services.map((service, index) => (
              <div className="service-card" key={index}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <Link to="/services">Explore More ↗</Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="home-gallery section-padding">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">OUR WORK</p>
            <h2>Made With <span>Precision</span></h2>
            <p>A glimpse of our craftsmanship and creativity.</p>
          </div>

          <div className="gallery-grid">
            <img
              src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=85"
              alt="Fashion collection"
            />
            <img
              src="https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=700&q=85"
              alt="Formal fashion"
            />
            <img
              src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=85"
              alt="Clothing design"
            />
          </div>

          <div className="center-button">
            <Link to="/gallery" className="btn btn-dark">
              View Full Gallery ↗
            </Link>
          </div>

        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div><h2>100%</h2><p>Personalized Service</p></div>
          <div><h2>01</h2><p>Perfect Fit Philosophy</p></div>
          <div><h2>∞</h2><p>Style Possibilities</p></div>
        </div>
      </section>

      <section className="testimonial-section section-padding">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">CLIENT EXPERIENCES</p>
            <h2>What People <span>Say</span></h2>
          </div>

          <div className="testimonial-grid">
            {testimonials.map((item, index) => (
              <div className="testimonial-card" key={index}>
                <div className="stars">★★★★★</div>
                <p>"{item.text}"</p>
                <h4>{item.name}</h4>
                <span>Verified Customer</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-content">
          <p className="eyebrow">YOUR STYLE, OUR CRAFT</p>
          <h2>Let's Create Your<br /><span>Perfect Look.</span></h2>
          <p>Book your appointment and experience premium tailoring.</p>
          <Link to="/contact" className="btn btn-gold">
            Book Your Appointment ↗
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;