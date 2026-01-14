import './Footer.css';

const Footer = () => {
  const galleryImages = [
    '/assets/images/gallery-1.jpg',
    '/assets/images/gallery-2.jpg',
    '/assets/images/gallery-3.jpg',
    '/assets/images/gallery-4.jpg',
    '/assets/images/gallery-5.jpg',
    '/assets/images/gallery-6.jpg',
    '/assets/images/gallery-7.jpg',
    '/assets/images/gallery-8.jpg'
  ];

  return (
    <footer className="footer">
      {/* Gallery Preview */}
      <div className="footer-gallery">
        <div className="gallery-grid">
          {galleryImages.map((image, index) => (
            <div key={index} className="gallery-item hover-scale">
              <img
                src={image}
                alt={`ChutNee Gallery ${index + 1}`}
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.style.background = `linear-gradient(135deg, 
                    ${index % 2 === 0 ? 'var(--teal-primary)' : 'var(--pink-cta)'}, 
                    ${index % 2 === 0 ? 'var(--pink-cta)' : 'var(--purple-accent)'})`;
                  e.target.parentElement.style.minHeight = '150px';
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            {/* Column 1: Logo & Description */}
            <div className="footer-column">
              <div className="footer-logo">
                <div className="logo-circle">C</div>
                <span className="logo-text">CHUTNEE</span>
              </div>
              <p className="footer-description">
                Experience the perfect blend of tradition and innovation in every bite. 
                Authentic flavors crafted with love and passion.
              </p>
              <div className="footer-social">
                <a href="https://snapchat.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Snapchat">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm6.9 16.5c-1.5 0-2.7 1.8-4.2 2.7-1.2.7-2.4.9-3.7.9s-2.5-.2-3.7-.9c-1.5-.9-2.7-2.7-4.2-2.7-.3 0-.6 0-.9.1-.3.1-.5.1-.5-.2 0-.2.1-.3.4-.5.6-.3 1.2-.9 1.5-1.5.2-.3.2-.6.2-.9 0-.5-.3-.9-.8-.9-.3 0-.5.1-.7.3-.2.2-.3.4-.3.7 0 .2 0 .4.1.6-.3-.1-.5-.1-.8-.1-1.2 0-2.1.9-2.1 2.1 0 .8.4 1.5 1.1 1.9.2.1.4.2.6.2.3 0 .6-.1.8-.3.2-.2.3-.4.3-.7 0-.2 0-.4-.1-.6.3.1.5.1.8.1.5 0 .9-.3.9-.8 0-.3-.1-.5-.2-.7-.3-.6-.9-1.2-1.5-1.5-.3-.2-.4-.3-.4-.5 0-.3.2-.3.5-.2.3.1.6.1.9.1 1.5 0 2.7-1.8 4.2-2.7 1.2-.7 2.4-.9 3.7-.9s2.5.2 3.7.9c1.5.9 2.7 2.7 4.2 2.7.3 0 .6 0 .9-.1.3-.1.5-.1.5.2 0 .2-.1.3-.4.5-.6.3-1.2.9-1.5 1.5-.1.2-.2.5-.2.7 0 .5.4.8.9.8.3 0 .5 0 .8-.1-.1.2-.1.4-.1.6 0 .3.1.5.3.7.2.2.5.3.8.3.2 0 .4-.1.6-.2.7-.4 1.1-1.1 1.1-1.9 0-1.2-.9-2.1-2.1-2.1-.3 0-.5 0-.8.1.1-.2.1-.4.1-.6 0-.3-.1-.5-.3-.7-.2-.2-.4-.3-.7-.3-.5 0-.8.4-.8.9 0 .3.1.6.2.9.3.6.9 1.2 1.5 1.5.3.2.4.3.4.5 0 .3-.2.3-.5.2-.3-.1-.6-.1-.9-.1z"/>
                  </svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="TikTok">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="footer-column">
              <h3 className="footer-heading">Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#about">Our Story</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#reservation">Reservations</a></li>
                <li><a href="#events">Events</a></li>
                <li><a href="#family">ChutNee Family</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>

            {/* Column 3: Opening Hours */}
            <div className="footer-column">
              <h3 className="footer-heading">Opening Hours</h3>
              <ul className="footer-info">
                <li>
                  <strong>Monday - Thursday</strong>
                  <span>9:00 AM - 10:00 PM</span>
                </li>
                <li>
                  <strong>Friday - Saturday</strong>
                  <span>9:00 AM - 11:00 PM</span>
                </li>
                <li>
                  <strong>Sunday</strong>
                  <span>10:00 AM - 9:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div className="footer-column">
              <h3 className="footer-heading">Get In Touch</h3>
              <ul className="footer-contact">
                <li>
                  <span className="icon">📍</span>
                  <span>124 The Broadway<br/>Southall, London<br/>UB1 1QF</span>
                </li>
                <li>
                  <span className="icon">📞</span>
                  <a href="tel:02085711688">020 8571 1688</a>
                </li>
                <li>
                  <span className="icon">✉️</span>
                  <a href="mailto:info@chutnee.co.uk">info@chutnee.co.uk</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p>&copy; {new Date().getFullYear()} ChutNee. All rights reserved.</p>
            <p className="developed-by">
              Developed by <span className="highlight">FOOOD.AI</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
