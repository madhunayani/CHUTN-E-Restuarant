import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-left slide-in-left">
            <h1 className="hero-title">
              <span className="hero-welcome">WELCOME TO</span>
              <span className="hero-brand">CHUTNEE</span>
            </h1>
            <p className="hero-subtitle">
              Experience the perfect blend of tradition and innovation in every bite. 
              Authentic flavors crafted with love and passion.
            </p>
            <div className="hero-buttons">
              <a href="#menu" className="btn btn-primary">
                VIEW MENU →
              </a>
              <a href="#reservation" className="btn btn-pink pulse">
                BOOK A TABLE →
              </a>
            </div>
          </div>
          
          <div className="hero-right">
            <button className="play-button float backdrop-blur" aria-label="Play video">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="scroll-line"></div>
        <span className="scroll-text">SCROLL</span>
      </div>
    </section>
  );
};

export default Hero;
