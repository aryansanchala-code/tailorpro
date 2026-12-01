import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Animation Settings
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};

const fadeLeft = {
  hidden: { opacity: 0, x: -70 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: "easeOut" }
  }
};

const fadeRight = {
  hidden: { opacity: 0, x: 70 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: "easeOut" }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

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
      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-overlay"></div>

        <motion.div
          className="container hero-content"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.p className="eyebrow" variants={fadeUp}>
            THE ART OF PERFECT FIT
          </motion.p>

          <motion.h1 variants={fadeUp}>
            WEAR YOUR
            <br />
            <span>CONFIDENCE.</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            variants={fadeUp}
          >
            Experience the art of premium tailoring.
            Crafted with precision, designed for you.
          </motion.p>

          <motion.div
            className="hero-buttons"
            variants={fadeUp}
          >
            <Link to="/services" className="btn btn-gold">
              Explore Services ↗
            </Link>

            <Link to="/about" className="btn btn-outline">
              Discover More
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span>EST. WITH PASSION</span>
          <span>CRAFTED FOR YOU</span>
        </motion.div>
      </section>

      {/* INTRO SECTION */}

      <section className="intro section-padding">
        <div className="container intro-grid">

          <motion.div
            className="intro-image"
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85"
              alt="Professional tailoring"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
            />

            <div className="image-label">
              <strong>100%</strong>
              <span>Perfect Fit</span>
            </div>
          </motion.div>

          <motion.div
            className="intro-content"
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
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
          </motion.div>

        </div>
      </section>

      {/* SERVICES SECTION */}

      <section className="services-section section-padding">
        <div className="container">

          <motion.div
            className="section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="eyebrow">WHAT WE DO</p>
            <h2>Our Expert <span>Services</span></h2>
            <p>Craftsmanship that makes every outfit special.</p>
          </motion.div>

          <motion.div
            className="service-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {services.map((service, index) => (
              <motion.div
                className="service-card"
                key={index}
                variants={fadeUp}
                whileHover={{
                  y: -12,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <Link to="/services">Explore More ↗</Link>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* GALLERY SECTION */}

      <section className="home-gallery section-padding">
        <div className="container">

          <motion.div
            className="section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="eyebrow">OUR WORK</p>
            <h2>Made With <span>Precision</span></h2>
            <p>A glimpse of our craftsmanship and creativity.</p>
          </motion.div>

          <motion.div
            className="gallery-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=85",
              "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=700&q=85",
              "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=700&q=85"
            ].map((image, index) => (
              <motion.img
                key={index}
                src={image}
                alt="Fashion collection"
                variants={fadeUp}
                whileHover={{
                  scale: 1.06,
                  transition: { duration: 0.5 }
                }}
              />
            ))}
          </motion.div>

          <motion.div
            className="center-button"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link to="/gallery" className="btn btn-dark">
              View Full Gallery ↗
            </Link>
          </motion.div>

        </div>
      </section>

      {/* STATS SECTION */}

      <motion.section
        className="stats-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container stats-grid">
          <div>
            <h2>100%</h2>
            <p>Personalized Service</p>
          </div>

          <div>
            <h2>01</h2>
            <p>Perfect Fit Philosophy</p>
          </div>

          <div>
            <h2>∞</h2>
            <p>Style Possibilities</p>
          </div>
        </div>
      </motion.section>

      {/* TESTIMONIAL SECTION */}

      <section className="testimonial-section section-padding">
        <div className="container">

          <motion.div
            className="section-heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="eyebrow">CLIENT EXPERIENCES</p>
            <h2>What People <span>Say</span></h2>
          </motion.div>

          <motion.div
            className="testimonial-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {testimonials.map((item, index) => (
              <motion.div
                className="testimonial-card"
                key={index}
                variants={fadeUp}
                whileHover={{
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="stars">★★★★★</div>
                <p>"{item.text}"</p>
                <h4>{item.name}</h4>
                <span>Verified Customer</span>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* CTA SECTION */}

      <motion.section
        className="cta-section"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="container cta-content"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.p className="eyebrow" variants={fadeUp}>
            YOUR STYLE, OUR CRAFT
          </motion.p>

          <motion.h2 variants={fadeUp}>
            Let's Create Your
            <br />
            <span>Perfect Look.</span>
          </motion.h2>

          <motion.p variants={fadeUp}>
            Book your appointment and experience premium tailoring.
          </motion.p>

          <motion.div variants={fadeUp}>
            <Link to="/contact" className="btn btn-gold">
              Book Your Appointment ↗
            </Link>
          </motion.div>
        </motion.div>
      </motion.section>

    </>
  );
}

export default Home;