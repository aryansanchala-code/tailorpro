function Gallery() {
  const images = [
    "photo-1593032465175-481ac7f401a0",
    "photo-1591047139829-d91aecb6caea",
    "photo-1598033129183-c4f50c736f10",
    "photo-1618354691373-d851c5c3a990",
    "photo-1529139574466-a303027c1d8b",
    "photo-1483985988355-763728e1935b",
    "photo-1595777457583-95e059d581b8",
    "photo-1566206091558-7f218b696731"
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">OUR CREATIONS</p>
          <h1>Our <span>Gallery</span></h1>
          <p>A collection of style, detail and craftsmanship.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">

          <div className="section-heading">
            <p className="eyebrow">INSPIRED BY STYLE</p>
            <h2>Our Creative <span>Work</span></h2>
          </div>

          <div className="gallery-grid full-gallery">
            {images.map((image, index) => (
              <div className="gallery-item" key={index}>
                <img
                  src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=800&q=85`}
                  alt={`Tailoring collection ${index + 1}`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

export default Gallery;