import { useState } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

const PhotoGallery = ({ photos = [], hotelName = '' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const images = photos.length > 0 ? photos : [];

  if (images.length === 0) {
    return (
      <div className="photo-gallery">
        <div className="gallery-main">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
            No photos available
          </div>
        </div>
      </div>
    );
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="photo-gallery">
      <div className="gallery-main">
        <img src={images[activeIndex]} alt={`${hotelName} photo ${activeIndex + 1}`} />
        {images.length > 1 && (
          <>
            <button className="gallery-nav gallery-prev" onClick={handlePrev}>
              <LuChevronLeft />
            </button>
            <button className="gallery-nav gallery-next" onClick={handleNext}>
              <LuChevronRight />
            </button>
            <span className="gallery-counter">
              {activeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbnails">
          {images.map((img, index) => (
            <div
              key={index}
              className={`gallery-thumb ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <img src={img} alt={`${hotelName} thumbnail ${index + 1}`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PhotoGallery;
