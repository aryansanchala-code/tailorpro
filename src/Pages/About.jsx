const values = [
  { icon: "🎯", title: "Precision", text: "Darek stitch ma accuracy ane perfection." },
  { icon: "🧶", title: "Premium Fabric", text: "Best quality fabrics, long-lasting comfort." },
  { icon: "⏱️", title: "On-Time Delivery", text: "Tamara samay ni kimat, vachan mujab delivery." },
  { icon: "💎", title: "Custom Design", text: "Tamari personality mujab unique designs." },
];

const timeline = [
  { year: "2005", text: "Nani dukan thi shuruaat." },
  { year: "2012", text: "Custom suit & designer wear ni shuruaat." },
  { year: "2018", text: "Bijo showroom ane 15+ expert tailors." },
  { year: "2024", text: "5000+ khush customers nu vishwas." },
];

function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="tag fade-up">About Us</p>
          <h1 className="fade-up d1">
            Our <span className="gold-text">Story</span>
          </h1>
          <p className="fade-up d2">
            Craftsmanship, passion ane perfection nu sumel.
          </p>
        </div>
      </section>

      <section>
        <div className="container about-grid">
          <div className="about-img reveal">
            <div className="about-box">
              <span>✂️</span>
              <h3>15+ Years</h3>
              <p>of Tailoring Excellence</p>
            </div>
          </div>

          <div className="reveal delay-2">
            <p className="tag">Who We Are</p>
            <h2>
              Crafting Confidence,{" "}
              <span className="gold-text">One Stitch</span> At A Time
            </h2>

            <p className="about-text">
              TailorPro ma amey 15 varsh thi vadhu samay thi traditional
              craftsmanship ane modern fashion ne joddi ne perfect fitting
              kapda taiyar karie chhie. Amaro mission che, darek customer ne
              confidence ane comfort aapvo.
            </p>

            <p className="about-text">
              Suit thi laine wedding wear sudhi, darek piece tamara mapa ane
              pasand mujab hand-crafted hoy che.
            </p>
          </div>
        </div>
      </section>

      <section className="alt-bg">
        <div className="container">
          <div className="section-head reveal">
            <p className="tag">Why Choose Us</p>
            <h2>
              Our <span className="gold-text">Values</span>
            </h2>
          </div>

          <div className="grid-4">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`card reveal delay-${i + 1}`}
              >
                <div className="card-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head reveal">
            <p className="tag">Our Journey</p>
            <h2>Milestones</h2>
          </div>

          <div className="timeline">
            {timeline.map((t, i) => (
              <div
                key={t.year}
                className={`time-item reveal delay-${i + 1}`}
              >
                <span className="time-year">{t.year}</span>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;