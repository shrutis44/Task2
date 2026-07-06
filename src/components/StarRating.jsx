import { LuStar } from 'react-icons/lu';

const StarRating = ({ rating, size = 16 }) => {
  const numRating = parseFloat(rating) || 0;
  const fullStars = Math.floor(numRating);
  const hasHalfStar = numRating % 1 >= 0.25;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="star-rating">
      {[...Array(fullStars)].map((_, i) => (
        <LuStar key={`full-${i}`} size={size} className="star-filled" />
      ))}
      {hasHalfStar && (
        <span style={{ position: 'relative', display: 'inline-flex' }}>
          <LuStar size={size} />
          <span style={{
            position: 'absolute', top: 0, left: 0,
            width: '50%', overflow: 'hidden', display: 'inline-flex',
          }}>
            <LuStar size={size} className="star-filled" />
          </span>
        </span>
      )}
      {[...Array(Math.max(0, emptyStars))].map((_, i) => (
        <LuStar key={`empty-${i}`} size={size} />
      ))}
      <span className="rating-value">{numRating.toFixed(1)}</span>
    </div>
  );
};

export default StarRating;
