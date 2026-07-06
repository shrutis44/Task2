import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LuSearch } from 'react-icons/lu';

const heroImages = [
  'https://images.unsplash.com/photo-1551918120-9739cb430c6d?w=1920&q=80',
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&q=80',
  'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=1920&q=80',
  'https://images.unsplash.com/photo-1559508551-44bff1de756b?w=1920&q=80',
];

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/hotels?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <section className="hero">
      {heroImages.map((img, index) => (
        <div
          key={index}
          className={`hero-bg ${index === currentImage ? 'hero-bg-active' : ''}`}
        >
          <img src={img} alt={`Hotel background ${index + 1}`} />
        </div>
      ))}

      <div className="hero-overlay" />

      <div className="hero-content">
        <h1>Discover Your Perfect Stay</h1>
        <p className="hero-subtitle">
          Explore 500+ handpicked hotels across India with the best prices,
          premium amenities, and unforgettable experiences.
        </p>

        <div className="hero-search">
          <input
            type="text"
            placeholder="Search by hotel name or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={handleSearch}>
            <LuSearch /> Search
          </button>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-value">500+</span>
            <span className="hero-stat-label">Hotels</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">12</span>
            <span className="hero-stat-label">Cities</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">4.5</span>
            <span className="hero-stat-label">Avg Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
