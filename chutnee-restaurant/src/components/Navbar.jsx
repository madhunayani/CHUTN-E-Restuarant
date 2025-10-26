import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { name: 'OUR STORY', href: '#about' },
    { name: 'MENU', href: '#menu' },
    { name: 'AFTERNOON TEA', href: '#tea' },
    { name: 'EVENTS', href: '#events' },
    { name: 'CHUTNEE FAMILY', href: '#family' },
    { name: 'CONTACT', href: '#contact' }
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <div className="contact-bar">
        <div className="container">
          <div className="contact-bar-content">
            <div className="contact-info">
              <span className="contact-item">
                <span className="icon">📍</span>
                124 THE BROADWAY, SOUTHALL, LONDON, UB1 1QF
              </span>
              <span className="contact-divider">|</span>
              <span className="contact-item">
                <span className="icon">📞</span>
                02085711688
              </span>
            </div>
            <div className="social-icons">
              <a href="https://snapchat.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Snapchat">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm6.9 16.5c-1.5 0-2.7 1.8-4.2 2.7-1.2.7-2.4.9-3.7.9s-2.5-.2-3.7-.9c-1.5-.9-2.7-2.7-4.2-2.7-.3 0-.6 0-.9.1-.3.1-.5.1-.5-.2 0-.2.1-.3.4-.5.6-.3 1.2-.9 1.5-1.5.2-.3.2-.6.2-.9 0-.5-.3-.9-.8-.9-.3 0-.5.1-.7.3-.2.2-.3.4-.3.7 0 .2 0 .4.1.6-.3-.1-.5-.1-.8-.1-1.2 0-2.1.9-2.1 2.1 0 .8.4 1.5 1.1 1.9.2.1.4.2.6.2.3 0 .6-.1.8-.3.2-.2.3-.4.3-.7 0-.2 0-.4-.1-.6.3.1.5.1.8.1.5 0 .9-.3.9-.8 0-.3-.1-.5-.2-.7-.3-.6-.9-1.2-1.5-1.5-.3-.2-.4-.3-.4-.5 0-.3.2-.3.5-.2.3.1.6.1.9.1 1.5 0 2.7-1.8 4.2-2.7 1.2-.7 2.4-.9 3.7-.9s2.5.2 3.7.9c1.5.9 2.7 2.7 4.2 2.7.3 0 .6 0 .9-.1.3-.1.5-.1.5.2 0 .2-.1.3-.4.5-.6.3-1.2.9-1.5 1.5-.1.2-.2.5-.2.7 0 .5.4.8.9.8.3 0 .5 0 .8-.1-.1.2-.1.4-.1.6 0 .3.1.5.3.7.2.2.5.3.8.3.2 0 .4-.1.6-.2.7-.4 1.1-1.1 1.1-1.9 0-1.2-.9-2.1-2.1-2.1-.3 0-.5 0-.8.1.1-.2.1-.4.1-.6 0-.3-.1-.5-.3-.7-.2-.2-.4-.3-.7-.3-.5 0-.8.4-.8.9 0 .3.1.6.2.9.3.6.9 1.2 1.5 1.5.3.2.4.3.4.5 0 .3-.2.3-.5.2-.3-.1-.6-.1-.9-.1z"/>
                </svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="TikTok">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-content">
            {/* Logo */}
            <a href="/" className="logo">
              <div className="logo-circle">C</div>
              <span className="logo-text">CHUTNEE</span>
            </a>

            {/* Desktop Navigation */}
            <ul className="nav-links desktop-nav">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="nav-link">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <a href="#reservation" className="btn btn-pink reservation-btn">
              RESERVATION →
            </a>

            {/* Mobile Menu Toggle */}
            <button 
              className={`hamburger ${isMenuOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <ul className="mobile-nav-links">
            {navLinks.map((link, index) => (
              <li key={index} className="mobile-nav-item" style={{ animationDelay: `${index * 0.1}s` }}>
                <a 
                  href={link.href} 
                  className="mobile-nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="mobile-nav-item" style={{ animationDelay: `${navLinks.length * 0.1}s` }}>
              <a href="#reservation" className="btn btn-pink" style={{ width: '100%' }}>
                RESERVATION →
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Overlay */}
      {isMenuOpen && (
        <div 
          className="menu-overlay" 
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
