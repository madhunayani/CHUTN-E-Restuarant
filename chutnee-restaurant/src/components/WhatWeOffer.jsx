import './WhatWeOffer.css';

const WhatWeOffer = () => {
  const offerings = [
    {
      id: 1,
      title: 'BREAKFAST',
      icon: '🍳',
      color: '#FFD166',
      image: '/assets/images/breakfast.jpg'
    },
    {
      id: 2,
      title: 'STREET FOOD',
      icon: '🌮',
      color: '#FF6B9D',
      image: '/assets/images/street-food.jpg'
    },
    {
      id: 3,
      title: 'DESSERTS',
      icon: '🍰',
      color: '#C9A0DC',
      image: '/assets/images/desserts.jpg'
    },
    {
      id: 4,
      title: 'CHAII',
      icon: '☕',
      color: '#98D8C8',
      image: '/assets/images/chai.jpg'
    },
    {
      id: 5,
      title: 'HOT DRINKS',
      icon: '🍵',
      color: '#F7B267',
      image: '/assets/images/hot-drinks.jpg'
    },
    {
      id: 6,
      title: 'COLD DRINKS',
      icon: '🥤',
      color: '#6BCF7F',
      image: '/assets/images/cold-drinks.jpg'
    }
  ];

  return (
    <section className="what-we-offer section" id="menu">
      <div className="container">
        <div className="section-header text-center fade-in-element">
          <h2 className="section-title">
            What We <span className="text-teal">Offer</span>
          </h2>
          <p className="section-subtitle">
            Discover our diverse menu crafted to satisfy every craving
          </p>
        </div>

        <div className="offerings-grid">
          {offerings.map((item, index) => (
            <div
              key={item.id}
              className={`offering-card fade-in-element hover-lift stagger-${index + 1}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div 
                className="offering-card-inner blob-morph-continuous"
                style={{ backgroundColor: item.color }}
              >
                <div className="offering-image">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="offering-icon">{item.icon}</div>
                </div>
              </div>
              <h3 className="offering-title">{item.title}</h3>
            </div>
          ))}
        </div>

        <div className="text-center" style={{ marginTop: '3rem' }}>
          <a href="#full-menu" className="btn btn-pink pulse">
            VIEW FULL MENU →
          </a>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="decorative-blob blob-left"></div>
      <div className="decorative-blob blob-right"></div>
    </section>
  );
};

export default WhatWeOffer;
