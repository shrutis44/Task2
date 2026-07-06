import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LuMapPin } from 'react-icons/lu';
import StarRating from './StarRating';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80';

const HotelCard = ({ hotel }) => {
  const { id, name, price, thumbnail, rating, location, description } = hotel;
  const [imgSrc, setImgSrc] = useState(thumbnail || FALLBACK_IMAGE);

  const formattedPrice = `₹${parseFloat(price).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

  return (
    <Link to={`/hotels/${id}`} className="hotel-card">
      <div className="hotel-card-image">
        <img
          src={imgSrc}
          alt={name}
          loading="lazy"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
        />
        <span className="hotel-card-location">
          <LuMapPin />
          {location}
        </span>
        <span className="hotel-card-price">{formattedPrice}</span>
      </div>
      <div className="hotel-card-body">
        <h3 className="hotel-card-name">{name}</h3>
        <div className="hotel-card-rating">
          <StarRating rating={rating} />
        </div>
        <p className="hotel-card-desc">{description}</p>
      </div>
    </Link>
  );
};

export default HotelCard;
