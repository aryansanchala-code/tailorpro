import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=800&q=85",
      title: "Custom Suits",
      description: "Premium custom-made suits with elegant fitting."
    },
    {
      image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=85",
      title: "Blazers",
      description: "Stylish blazers for formal and special occasions."
    },
    {
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85",
      title: "Shirts & Trousers",
      description: "Comfortable and perfectly fitted everyday wear."
    },
    {
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85",
      title: "Women's Wear",
      description: "Beautiful outfits designed with personal attention."
    },
    {
      image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=800&q=85",
      title: "Traditional Wear",
      description: "Elegant traditional outfits for memorable occasions."
    },
    {
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=85",
      title: "Alterations",
      description: "Professional alterations for a comfortable fit."
    }
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">WHAT WE OFFER</p>
          <h1>Our <span>Services</span></h1>
          <p>Designed with care. Tailored for perfection.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">MADE FOR YOUR STYLE</p>
            <h2>Explore Our <span>Collection</span></h2>
          </div>

          <div className="products-grid">
            {services.map((service, index) => (
              <div className="product-card" key={index}>
                <div className="product-image">
                  <img src={service.image} alt={service.title} />
                </div>

                <div className="product-info">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link to="/contact">Book This Service ↗</Link>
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