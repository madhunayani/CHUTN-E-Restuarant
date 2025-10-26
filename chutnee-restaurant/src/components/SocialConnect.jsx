import './SocialConnect.css';

const SocialConnect = () => {
  const socialPlatforms = [
    {
      id: 1,
      name: 'TIKTOK',
      icon: '📱',
      color: '#000000',
      followers: '50K+',
      url: 'https://tiktok.com/@chutnee'
    },
    {
      id: 2,
      name: 'INSTAGRAM',
      icon: '📷',
      color: '#E4405F',
      followers: '75K+',
      url: 'https://instagram.com/chutnee'
    },
    {
      id: 3,
      name: 'SNAPCHAT',
      icon: '👻',
      color: '#FFFC00',
      followers: '30K+',
      url: 'https://snapchat.com/add/chutnee'
    }
  ];

  return (
    <section className="social-connect section" id="social">
      <div className="social-background"></div>
      <div className="container">
        <div className="section-header text-center fade-in-element">
          <h2 className="section-title text-white">
            Connect With <span className="text-yellow">Us</span>
          </h2>
          <p className="section-subtitle" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Join our growing community on social media
          </p>
        </div>

        <div className="social-platforms">
          {socialPlatforms.map((platform, index) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`social-platform-card fade-in-element hover-lift stagger-${index + 1}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="platform-blob blob-morph-continuous">
                <div className="platform-content">
                  <div className="platform-icon">{platform.icon}</div>
                  <h3 className="platform-name">{platform.name}</h3>
                  <p className="platform-followers">{platform.followers} Followers</p>
                  <div className="platform-cta">
                    <span>Follow Us</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="social-stats text-center">
          <div className="stat-item fade-in-element">
            <h3>155K+</h3>
            <p>Total Followers</p>
          </div>
          <div className="stat-item fade-in-element" style={{ animationDelay: '0.2s' }}>
            <h3>10K+</h3>
            <p>Monthly Posts</p>
          </div>
          <div className="stat-item fade-in-element" style={{ animationDelay: '0.4s' }}>
            <h3>98%</h3>
            <p>Engagement Rate</p>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="floating-emoji emoji-1">🍛</div>
      <div className="floating-emoji emoji-2">🥘</div>
      <div className="floating-emoji emoji-3">☕</div>
      <div className="floating-emoji emoji-4">🍰</div>
    </section>
  );
};

export default SocialConnect;
