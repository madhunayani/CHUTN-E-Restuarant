import './WatchReels.css';

const WatchReels = () => {
  const reels = [
    { id: 1, thumbnail: '/assets/images/reel-1.jpg', title: 'Behind the Scenes' },
    { id: 2, thumbnail: '/assets/images/reel-2.jpg', title: 'Chef Special' },
    { id: 3, thumbnail: '/assets/images/reel-3.jpg', title: 'Customer Favorites' },
    { id: 4, thumbnail: '/assets/images/reel-4.jpg', title: 'Making of Masala Dosa' }
  ];

  return (
    <section className="watch-reels section" id="reels">
      <div className="reels-background"></div>
      <div className="container">
        <div className="section-header text-center fade-in-element">
          <h2 className="section-title text-white">
            Watch Our <span className="text-yellow">Reels</span>
          </h2>
          <p className="section-subtitle" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Get a glimpse of the ChutNee experience
          </p>
        </div>

        <div className="reels-grid">
          {reels.map((reel, index) => (
            <div
              key={reel.id}
              className={`reel-card fade-in-element hover-lift stagger-${index + 1}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="reel-thumbnail">
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  loading="lazy"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.style.background = `linear-gradient(135deg, 
                      ${index % 2 === 0 ? 'var(--teal-primary)' : 'var(--pink-cta)'}, 
                      ${index % 2 === 0 ? 'var(--pink-cta)' : 'var(--purple-accent)'})`;
                    e.target.parentElement.style.minHeight = '450px';
                  }}
                />
                <div className="reel-overlay">
                  <button className="reel-play-button" aria-label={`Play ${reel.title}`}>
                    <svg width="50" height="50" viewBox="0 0 24 24" fill="white">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </button>
                  <div className="reel-title">{reel.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center" style={{ marginTop: '3rem' }}>
          <a 
            href="https://instagram.com/chutnee" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-white"
          >
            FOLLOW US ON INSTAGRAM →
          </a>
        </div>
      </div>
    </section>
  );
};

export default WatchReels;
