import { useState } from 'react';
import './BestSellers.css';

const BestSellers = () => {
  const products = [
    { id: 1, name: 'Butter Chicken Masala', image: '/assets/images/butter-chicken.jpg' },
    { id: 2, name: 'Paneer Tikka Special', image: '/assets/images/paneer-tikka.jpg' },
    { id: 3, name: 'Masala Dosa', image: '/assets/images/dosa.jpg' },
    { id: 4, name: 'Biryani Deluxe', image: '/assets/images/biryani.jpg' },
    { id: 5, name: 'Samosa Chaat', image: '/assets/images/samosa.jpg' }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === products.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? products.length - 1 : prevIndex - 1
    );
  };

  const getVisibleItems = () => {
    const items = [];
    for (let i = -1; i <= 1; i++) {
      const index = (currentIndex + i + products.length) % products.length;
      items.push({ ...products[index], position: i });
    }
    return items;
  };

  return (
    <section className="best-sellers section" id="best-sellers">
      <div className="best-sellers-overlay"></div>
      <div className="container">
        <div className="section-header text-center fade-in-element">
          <h2 className="section-title text-white">
            Our <span className="text-yellow">Best Sellers</span>
          </h2>
          <p className="section-subtitle" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Discover the dishes our customers can't get enough of
          </p>
        </div>

        <div className="carousel-container">
          <button 
            className="carousel-nav carousel-prev" 
            onClick={prevSlide}
            aria-label="Previous item"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>

          <div className="carousel-track">
            {getVisibleItems().map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className={`carousel-item ${
                  item.position === 0 ? 'active' : 
                  item.position === -1 ? 'prev' : 'next'
                }`}
              >
                <div className="carousel-item-inner">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.style.background = 'linear-gradient(135deg, var(--yellow-accent), var(--pink-cta))';
                      e.target.parentElement.style.minHeight = '350px';
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button 
            className="carousel-nav carousel-next" 
            onClick={nextSlide}
            aria-label="Next item"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>

        <div className="carousel-product-name">
          <h3>{products[currentIndex].name}</h3>
        </div>

        <div className="text-center" style={{ marginTop: '3rem' }}>
          <a href="#menu" className="btn btn-pink pulse">
            VIEW MENU →
          </a>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
