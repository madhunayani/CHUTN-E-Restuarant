import './ReserveTable.css';

const ReserveTable = () => {
  return (
    <section className="reserve-table" id="reservation">
      <div className="reserve-overlay"></div>
      <div className="container">
        <div className="reserve-content fade-in-element">
          <h2 className="reserve-title">
            Reserve Your Table at <span className="brand-cursive">ChutNée</span>
          </h2>
          <p className="reserve-description">
            Experience culinary excellence in a warm, inviting atmosphere. 
            Whether it's a romantic dinner, family celebration, or business lunch, 
            we're here to make your dining experience unforgettable.
          </p>
          <div className="reserve-buttons">
            <a href="tel:02085711688" className="btn btn-white">
              CALL NOW: 020 8571 1688
            </a>
            <a href="#contact" className="btn btn-outline">
              BOOK ONLINE →
            </a>
          </div>
          
          {/* Large Play Button */}
          <button className="reserve-play-button float backdrop-blur" aria-label="Watch video">
            <svg width="50" height="50" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReserveTable;
