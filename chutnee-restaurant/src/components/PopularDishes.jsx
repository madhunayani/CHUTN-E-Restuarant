import { useRef } from 'react';
import './PopularDishes.css';

const PopularDishes = () => {
  const scrollContainerRef = useRef(null);

  const dishes = [
    { id: 1, name: 'Paneer Tikka', price: '£12.99', image: '/assets/images/dish-1.jpg' },
    { id: 2, name: 'Chicken Biryani', price: '£14.99', image: '/assets/images/dish-2.jpg' },
    { id: 3, name: 'Butter Naan', price: '£3.99', image: '/assets/images/dish-3.jpg' },
    { id: 4, name: 'Samosa Platter', price: '£8.99', image: '/assets/images/dish-4.jpg' },
    { id: 5, name: 'Masala Dosa', price: '£10.99', image: '/assets/images/dish-5.jpg' },
    { id: 6, name: 'Gulab Jamun', price: '£5.99', image: '/assets/images/dish-6.jpg' },
    { id: 7, name: 'Chai Latte', price: '£4.99', image: '/assets/images/dish-7.jpg' }
  ];

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350;
      const newScrollLeft = scrollContainerRef.current.scrollLeft + 
        (direction === 'left' ? -scrollAmount : scrollAmount);
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="popular-dishes section" id="popular-dishes">
      <div className="container-full">
        <div className="section-header text-center fade-in-element">
          <h2 className="section-title">
            Popular <span className="text-pink">Dishes</span>
          </h2>
          <p className="section-subtitle">
            Handpicked favorites loved by our community
          </p>
        </div>

        <div className="dishes-carousel-wrapper">
          <button 
            className="scroll-arrow scroll-arrow-left"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>

          <div className="dishes-scroll-container" ref={scrollContainerRef}>
            <div className="dishes-track">
              {dishes.map((dish, index) => (
                <div
                  key={dish.id}
                  className={`dish-card hover-lift fade-in-element stagger-${(index % 6) + 1}`}
                >
                  <div className="dish-image-wrapper blob-morph-continuous">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="dish-image"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.style.background = 'linear-gradient(135deg, var(--teal-primary), var(--pink-cta))';
                        e.target.parentElement.style.minHeight = '280px';
                      }}
                    />
                    <div className="dish-overlay">
                      <button className="quick-view-btn">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                          <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="dish-info">
                    <h3 className="dish-name">{dish.name}</h3>
                    <p className="dish-price">{dish.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            className="scroll-arrow scroll-arrow-right"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </div>

        <div className="text-center" style={{ marginTop: '3rem' }}>
          <a href="#menu" className="btn btn-primary">
            VIEW MENU →
          </a>
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
