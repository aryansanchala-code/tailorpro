import { Link } from "react-router-dom";

const featured = [
  { icon: "🤵", title: "Custom Suits", text: "Tamara measurement mujab hand-crafted premium suits." },
  { icon: "👔", title: "Formal Shirts", text: "Soft fabric, sharp collar ane perfect fitting." },
  { icon: "👗", title: "Designer Blouse", text: "Latest trending designs, perfect stitching sathe." },
  { icon: "🧵", title: "Alteration", text: "Fast ane precise alteration kaam same day ma." },
];

const steps = [
  { no: "01", title: "Consultation", text: "Tamari pasand, occasion ane budget samjiye." },
  { no: "02", title: "Measurement", text: "Expert tailor dwara perfect measurement." },
  { no: "03", title: "Stitching", text: "Premium fabric par careful hand-finished kaam." },
  { no: "04", title: "Delivery", text: "Time par delivery, final fitting sathe." },
];

const reviews = [
  { name: "Rajesh Patel", text: "Suit no fitting ekdum perfect hato. Wedding ma sau e compliment aapyu!" },
  { name: "Priya Shah", text: "Blouse design ane stitching superb. Time par delivery mali." },
  { name: "Amit Desai", text: "Best tailor in the city. Quality ane service top class." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-glow glow-1"></div>
        <div className="hero-glow glow-2"></div>
        <span className="float f1">✂️</span>
        <span className="float f2">🧵</span>
        <span className="float f3">📏</span>

        <div className="container hero-content">
          <p className="tag fade-up">Premium Tailoring Since 2005</p>

          <h1 className="fade-up d1">
            Perfect Fit. <br />
            <span className="gold-text">Perfect Style.</span>
          </h1>

          <p className="hero-sub fade-up d2">
            Handcrafted suits, shirts ane traditional wear, tamara mapa mujab,
            tamari style ma.
          </p>

          <div className="hero-btns fade-up d3">
            <Link to="/contact" className="btn btn-gold">
              Book Appointment
            </Link>

            <Link to="/services" className="btn btn-outline">
              View Services
            </Link>
          </div>

          <div className="stats fade-up d4">
            <div>
              <h3>15+</h3>
              <p>Years Experience</p>
            </div>

            <div>
              <h3>5000+</h3>
              <p>Happy Clients</p>
            </div>

            <div>
              <h3>100%</h3>
              <p>Perfect Fitting</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section>
        <div className="container">
          <div className="section-head reveal">
            <p className="tag">What We Do</p>
            <h2>
              Our Popular <span className="gold-text">Services</span>
            </h2>
          </div>

          <div className="grid-4">
            {featured.map((s, i) => (
              <div
                key={s.title}
                className={`card reveal delay-${i + 1}`}
              >
                <div className="card-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="alt-bg">
        <div className="container">
          <div className="section-head reveal">
            <p className="tag">How It Works</p>
            <h2>
              Simple <span className="gold-text">4 Step</span> Process
            </h2>
          </div>

          <div className="grid-4">
            {steps.map((s, i) => (
              <div
                key={s.no}
                className={`step reveal delay-${i + 1}`}
              >
                <span className="step-no">{s.no}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section>
        <div className="container">
          <div className="section-head reveal">
            <p className="tag">Testimonials</p>
            <h2>
              Client <span className="gold-text">Love</span>
            </h2>
          </div>

          <div className="grid-3">
            {reviews.map((r, i) => (
              <div
                key={r.name}
                className={`review reveal delay-${i + 1}`}
              >
                <div className="stars">★★★★★</div>
                <p>“{r.text}”</p>
                <h4>— {r.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta reveal">
          <h2>
            Ready For Your <span className="gold-text">Perfect Fit?</span>
          </h2>

          <p>
            Aaje j appointment book karo ane premium tailoring no anubhav lo.
          </p>

          <Link to="/contact" className="btn btn-gold">
            Contact Us Now
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;