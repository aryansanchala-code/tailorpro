import { useState } from "react";
import { Link } from "react-router-dom";

const allServices = [
  { cat: "Men", icon: "🤵", title: "Custom Suit", price: "₹6,500", text: "2-piece / 3-piece premium suit, perfect fitting." },
  { cat: "Men", icon: "🧥", title: "Blazer", price: "₹3,500", text: "Smart casual ane formal blazer, custom design." },
  { cat: "Men", icon: "👔", title: "Formal Shirt", price: "₹900", text: "Premium cotton shirt, tamara mapa mujab." },
  { cat: "Men", icon: "👖", title: "Trouser", price: "₹1,100", text: "Comfortable ane stylish trouser perfect fit." },
  { cat: "Women", icon: "👗", title: "Designer Blouse", price: "₹800", text: "Latest pattern, perfect stitching." },
  { cat: "Women", icon: "🥻", title: "Lehenga Choli", price: "₹4,500", text: "Wedding & festive special lehenga." },
  { cat: "Women", icon: "👚", title: "Salwar Suit", price: "₹1,800", text: "Custom salwar kameez, elegant designs." },
  { cat: "Women", icon: "🧣", title: "Gown", price: "₹3,200", text: "Party & wedding gown, premium finish." },
  { cat: "Alteration", icon: "🧵", title: "Length Alteration", price: "₹150", text: "Pant, shirt, dress ni length fast ma." },
  { cat: "Alteration", icon: "📏", title: "Fitting Alteration", price: "₹300", text: "Loose/tight kapda ne perfect fit." },
  { cat: "Alteration", icon: "🪡", title: "Zip & Repair", price: "₹100", text: "Zip, button ane nana repair kaam." },
];

const tabs = ["All", "Men", "Women", "Alteration"];

function Services() {
  const [active, setActive] = useState("All");

  const list =
    active === "All"
      ? allServices
      : allServices.filter((s) => s.cat === active);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="tag fade-up">What We Offer</p>

          <h1 className="fade-up d1">
            Our <span className="gold-text">Services</span>
          </h1>

          <p className="fade-up d2">
            Darek jarurat mate perfect tailoring solution.
          </p>
        </div>
      </section>

      <section>
        <div className="container">

          <div className="tabs">
            {tabs.map((t) => (
              <button
                key={t}
                className={`tab ${active === t ? "tab-active" : ""}`}
                onClick={() => setActive(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid-4" key={active}>
            {list.map((s, i) => (
              <div
                key={s.title}
                className="card pop-in"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className="card-icon">{s.icon}</div>

                <h3>{s.title}</h3>

                <p>{s.text}</p>

                <div className="price-row">
                  <span className="price">
                    Starting {s.price}
                  </span>

                  <Link to="/contact" className="mini-btn">
                    Book →
                  </Link>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

export default Services;