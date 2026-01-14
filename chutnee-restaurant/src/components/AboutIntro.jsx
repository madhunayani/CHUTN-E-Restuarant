import './AboutIntro.css';

const AboutIntro = () => {
  return (
    <section className="about-intro section" id="about">
      <div className="container">
        <div className="about-intro-content">
          {/* Left Content */}
          <div className="about-intro-left fade-in-element">
            <h2 className="about-intro-title">
              Where <span className="text-pink">Tradition</span> Meets{' '}
              <span className="text-teal">Innovation</span>
            </h2>
            <p className="about-intro-text">
              At ChutNee, we believe food is more than just sustenance – it's an experience, 
              a memory, a celebration of culture and community. Our journey began with a simple 
              dream: to bring authentic flavors to life while embracing modern culinary techniques.
            </p>
            <p className="about-intro-text">
              Every dish is crafted with locally sourced ingredients, prepared with love, and 
              served with a smile. From traditional recipes passed down through generations to 
              innovative fusion creations, we're committed to delivering an unforgettable dining experience.
            </p>
            <a href="#menu" className="btn btn-primary">
              EXPLORE OUR MENU →
            </a>
          </div>

          {/* Right Content */}
          <div className="about-intro-right fade-in-element">
            <div className="about-image-wrapper">
              {/* Main Image with Blob Shape */}
              <div className="about-image blob-shape">
                <img 
                  src="/assets/images/about-food.jpg" 
                  alt="ChutNee signature dish"
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.style.background = 'linear-gradient(135deg, var(--teal-primary), var(--pink-cta))';
                    e.target.parentElement.style.minHeight = '500px';
                  }}
                />
                
                {/* Play Button Overlay */}
                <button className="about-play-button backdrop-blur" aria-label="Play video">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="white">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </button>
              </div>

              {/* Rotating Badge */}
              <div className="rotating-badge rotate">
                <svg viewBox="0 0 200 200" width="150" height="150">
                  <defs>
                    <path
                      id="circlePath"
                      d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                    />
                  </defs>
                  <circle cx="100" cy="100" r="75" fill="var(--pink-cta)" />
                  <text fontSize="13" fontWeight="700" fill="white" letterSpacing="3">
                    <textPath href="#circlePath" startOffset="0%">
                      CRAFTED BY CHUTNEE • CRAFTED BY CHUTNEE •
                    </textPath>
                  </text>
                  <circle cx="100" cy="100" r="40" fill="white" />
                  <text 
                    x="100" 
                    y="105" 
                    textAnchor="middle" 
                    fontSize="20" 
                    fontWeight="800" 
                    fill="var(--pink-cta)"
                  >
                    100%
                  </text>
                </svg>
              </div>

              {/* Decorative Floating Blobs */}
              <div className="floating-blob blob-1 blob-float">
                <div className="blob-inner"></div>
              </div>
              <div className="floating-blob blob-2 blob-float">
                <div className="blob-inner"></div>
              </div>
              <div className="floating-blob blob-3 blob-float">
                <div className="blob-inner"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="decorative-circle circle-1"></div>
      <div className="decorative-circle circle-2"></div>
    </section>
  );
};

export default AboutIntro;
