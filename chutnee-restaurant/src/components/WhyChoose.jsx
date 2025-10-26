import './WhyChoose.css';

const WhyChoose = () => {
  const stats = [
    {
      id: 1,
      number: '100%',
      label: 'Locally Sourced',
      icon: '🌱'
    },
    {
      id: 2,
      number: '98%',
      label: 'Friendly Service',
      icon: '😊'
    },
    {
      id: 3,
      number: '99%',
      label: 'Perfect for Gatherings',
      icon: '🎉'
    }
  ];

  return (
    <section className="why-choose section" id="why-choose">
      <div className="container">
        <div className="why-choose-content">
          {/* Left - Image */}
          <div className="why-choose-left fade-in-element">
            <div className="why-choose-image-wrapper">
              <div className="why-choose-image blob-shape">
                <img
                  src="/assets/images/restaurant-interior.jpg"
                  alt="ChutNee Restaurant Interior"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.style.background = 'linear-gradient(135deg, var(--pink-cta), var(--purple-accent))';
                    e.target.parentElement.style.minHeight = '500px';
                  }}
                />
              </div>

              {/* Decorative Elements */}
              <div className="decorative-element element-1">✨</div>
              <div className="decorative-element element-2">🌟</div>
              <div className="decorative-element element-3">✨</div>
              <div className="decorative-element element-4">🌟</div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="why-choose-right fade-in-element">
            <h2 className="why-choose-title">
              Why Choose <span className="text-pink">ChutNee</span>
            </h2>
            <h3 className="why-choose-subtitle">
              <span className="text-teal">Experience Excellence</span> in Every Visit
            </h3>
            <p className="why-choose-description">
              We're not just a restaurant – we're a destination for food lovers who 
              appreciate quality, authenticity, and exceptional service. Our commitment 
              to excellence shines through in every dish we serve and every smile we share.
            </p>
            <p className="why-choose-description">
              From farm-fresh ingredients to a welcoming atmosphere perfect for any occasion, 
              ChutNee offers an unparalleled dining experience that keeps our guests coming back.
            </p>

            {/* Stats Grid */}
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div
                  key={stat.id}
                  className={`stat-card hover-lift stagger-${index + 1}`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <a href="#reservation" className="btn btn-primary">
              MAKE A RESERVATION →
            </a>
          </div>
        </div>
      </div>

      {/* Background Decorations */}
      <div className="background-pattern pattern-1"></div>
      <div className="background-pattern pattern-2"></div>
    </section>
  );
};

export default WhyChoose;
