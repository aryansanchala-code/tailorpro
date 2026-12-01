import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">GET TO KNOW US</p>
          <h1>About <span>TailorPro</span></h1>
          <p>Where creativity meets craftsmanship.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container intro-grid">

          <div className="intro-image">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85"
              alt="Fashion and tailoring"
            />
          </div>

          <div className="intro-content">
            <p className="eyebrow">OUR STORY</p>
            <h2>Crafting Style.<br /><span>Creating Confidence.</span></h2>

            <p>
              TailorPro is dedicated to creating clothing that reflects
              individuality, comfort and elegance.
            </p>

            <p>
              We believe great tailoring is more than stitching fabric.
              It is about understanding your style, choosing the right
              fit and paying attention to every detail.
            </p>

            <Link to="/contact" className="btn btn-dark">
              Contact Us ↗
            </Link>
          </div>

        </div>
      </section>

      <section className="services-section section-padding">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">WHAT MAKES US DIFFERENT</p>
            <h2>Our <span>Values</span></h2>
          </div>

          <div className="service-grid">
            <div className="service-card">
              <div className="service-icon">✂</div>
              <h3>Expert Craftsmanship</h3>
              <p>Careful detailing and quality workmanship in every outfit.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">◇</div>
              <h3>Perfect Fitting</h3>
              <p>Every design is created with your comfort and fit in mind.</p>
            </div>

            <div className="service-card">
              <div className="service-icon">♢</div>
              <h3>Personal Style</h3>
              <p>Unique designs that match your personality and preferences.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;