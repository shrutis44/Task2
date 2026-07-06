import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LuArrowRight, LuMapPin, LuStar, LuTrendingUp } from 'react-icons/lu';
import { getAllHotels } from '../api/hotelApi';
import HeroSection from '../components/HeroSection';
import HotelCard from '../components/HotelCard';
import LocationBadges from '../components/LocationBadges';
import { SkeletonGrid } from '../components/LoadingSpinner';

const HomePage = () => {
  const [featuredHotels, setFeaturedHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getAllHotels({ order_by: '-rating', limit: 6 });
        setFeaturedHotels(data.data || []);
      } catch (err) {
        console.error('Failed to fetch featured hotels:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleLocationSelect = (location) => {
    if (location) {
      navigate(`/hotels?location=${encodeURIComponent(location)}`);
    } else {
      navigate('/hotels');
    }
  };

  return (
    <div className="home-page">
      <HeroSection />

      {/* Featured Hotels Section */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <LuTrendingUp className="section-icon" />
                Top Rated Hotels
              </h2>
              <p className="section-subtitle">
                Handpicked stays with the highest guest ratings
              </p>
            </div>
            <Link to="/hotels?order_by=-rating" className="view-all-btn">
              View All <LuArrowRight />
            </Link>
          </div>

          {loading ? (
            <SkeletonGrid count={6} />
          ) : (
            <div className="hotel-grid">
              {featuredHotels.map((hotel, index) => (
                <div
                  key={hotel.id}
                  className="animate-fadeInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <HotelCard hotel={hotel} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Explore by City Section */}
      <section className="section cities-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <LuMapPin className="section-icon" />
                Explore by City
              </h2>
              <p className="section-subtitle">
                Find the perfect hotel in your favorite Indian city
              </p>
            </div>
          </div>
          <LocationBadges
            selectedLocation=""
            onLocationSelect={handleLocationSelect}
          />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-section">
        <div className="container">
          <h2 className="section-title center">Why Choose StayScape?</h2>
          <p className="section-subtitle center">
            Your trusted companion for finding the best hotel deals
          </p>
          <div className="features-grid">
            <div className="feature-card animate-fadeInUp">
              <div className="feature-icon">
                <LuStar />
              </div>
              <h3>Curated Selection</h3>
              <p>500+ handpicked hotels across 12 major Indian cities with verified ratings</p>
            </div>
            <div className="feature-card animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
              <div className="feature-icon">
                <LuMapPin />
              </div>
              <h3>Best Locations</h3>
              <p>From bustling Mumbai to serene Goa, find stays in the most sought-after destinations</p>
            </div>
            <div className="feature-card animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <div className="feature-icon">
                <LuTrendingUp />
              </div>
              <h3>Best Prices</h3>
              <p>Compare prices across hotels and find the perfect stay within your budget</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
