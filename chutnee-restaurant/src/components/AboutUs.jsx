import './AboutUs.css';

const AboutUs = () => {
  const testimonials = [
    {
      id: 1,
      type: 'testimonial',
      rating: 5,
      text: '"The best Indian restaurant in London! Every dish is a masterpiece. The staff are incredibly friendly and the ambiance is perfect for any occasion."',
      author: 'Sarah Johnson',
      role: 'Food Blogger'
    },
    {
      id: 2,
      type: 'image',
      src: '/assets/images/food-showcase.jpg',
      alt: 'ChutNee Signature Dish'
    },
    {
      id: 3,
      type: 'testimonial',
      rating: 5,
      text: '"Absolutely incredible experience! The flavors are authentic and the presentation is stunning. Will definitely be coming back!"',
      author: 'Michael Chen',
      role: 'Regular Customer'
    },
    {
      id: 4,
      type: 'founders',
      image: '/assets/images/founders.jpg',
      title: 'Meet the Founders',
      description: 'Passionate about bringing authentic flavors to your table since 2015'
    },
    {
      id: 5,
      type: 'testimonial',
      rating: 5,
      text: '"ChutNee has become our family\'s favorite spot. The quality is consistently excellent and the atmosphere makes us feel at home."',
      author: 'Priya Sharma',
      role: 'Family Patron'
    },
    {
      id: 6,
      type: 'interior',
      image: '/assets/images/interior-design.jpg',
      title: 'Elegant Ambiance',
      description: 'Modern design meets traditional warmth'
    }
  ];

  const renderStars = (rating) => {
    return [...Array(rating)].map((_, i) => (
      <span key={i} className="star">⭐</span>
    ));
  };

  return (
    <section className="about-us section" id="testimonials">
      <div className="container">
        <div className="section-header text-center fade-in-element">
          <h2 className="section-title">
            What Our <span className="text-teal">Customers</span> Say
          </h2>
          <p className="section-subtitle">
            Real experiences from real people who love ChutNee
          </p>
        </div>

        <div className="masonry-grid">
          {testimonials.map((item, index) => (
            <div
              key={item.id}
              className={`masonry-item ${item.type} fade-in-element hover-lift stagger-${(index % 6) + 1}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {item.type === 'testimonial' && (
                <div className="testimonial-card">
                  <div className="rating">
                    {renderStars(item.rating)}
                  </div>
                  <p className="testimonial-text">{item.text}</p>
                  <div className="testimonial-author">
                    <h4>{item.author}</h4>
                    <p>{item.role}</p>
                  </div>
                </div>
              )}

              {item.type === 'image' && (
                <div className="image-card image-zoom-wrapper">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="image-zoom"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.style.background = 'linear-gradient(135deg, var(--teal-primary), var(--pink-cta))';
                      e.target.parentElement.style.minHeight = '400px';
                    }}
                  />
                </div>
              )}

              {item.type === 'founders' && (
                <div className="founders-card">
                  <div className="founders-image image-zoom-wrapper">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="image-zoom"
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.style.background = 'linear-gradient(135deg, var(--purple-accent), var(--pink-cta))';
                        e.target.parentElement.style.minHeight = '300px';
                      }}
                    />
                  </div>
                  <div className="founders-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              )}

              {item.type === 'interior' && (
                <div className="interior-card">
                  <div className="interior-image image-zoom-wrapper">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="image-zoom"
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.style.background = 'linear-gradient(135deg, var(--teal-primary), var(--yellow-accent))';
                        e.target.parentElement.style.minHeight = '300px';
                      }}
                    />
                  </div>
                  <div className="interior-content">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
