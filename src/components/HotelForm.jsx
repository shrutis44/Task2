import { useState, useEffect } from 'react';
import { LuX } from 'react-icons/lu';

const CITIES = [
  'Ahmedabad', 'Bengaluru', 'Chennai', 'Delhi', 'Goa',
  'Gurgaon', 'Hyderabad', 'Jaipur', 'Kolkata', 'Mumbai', 'Noida', 'Pune',
];

const HotelForm = ({ hotel, onSubmit, onClose, isLoading }) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    price: '',
    rating: '',
    description: '',
    thumbnail: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (hotel) {
      setFormData({
        name: hotel.name || '',
        location: hotel.location || '',
        price: hotel.price || '',
        rating: hotel.rating || '',
        description: hotel.description || '',
        thumbnail: hotel.thumbnail || '',
      });
    }
  }, [hotel]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.location) newErrors.location = 'Location is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.rating || parseFloat(formData.rating) < 0 || parseFloat(formData.rating) > 5)
      newErrors.rating = 'Rating must be between 0 and 5';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.thumbnail.trim()) newErrors.thumbnail = 'Thumbnail URL is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        price: parseFloat(formData.price),
        rating: parseFloat(formData.rating),
      });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="hotel-form-modal" onClick={(e) => e.stopPropagation()}>
        <div className="form-header">
          <h2>{hotel ? 'Edit Hotel' : 'Add New Hotel'}</h2>
          <button className="form-close-btn" onClick={onClose}>
            <LuX />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Hotel Name</label>
            <input
              type="text"
              placeholder="Enter hotel name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Location</label>
              <select
                value={formData.location}
                onChange={(e) => handleChange('location', e.target.value)}
              >
                <option value="">Select City</option>
                {CITIES.map(city => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              {errors.location && <span className="form-error">{errors.location}</span>}
            </div>
            <div className="form-group">
              <label>Price (₹/night)</label>
              <input
                type="number"
                placeholder="e.g. 5000"
                value={formData.price}
                onChange={(e) => handleChange('price', e.target.value)}
                min="0"
                step="0.01"
              />
              {errors.price && <span className="form-error">{errors.price}</span>}
            </div>
          </div>

          <div className="form-group">
            <label>Rating (0 - 5)</label>
            <input
              type="number"
              placeholder="e.g. 4.5"
              value={formData.rating}
              onChange={(e) => handleChange('rating', e.target.value)}
              min="0"
              max="5"
              step="0.1"
            />
            {errors.rating && <span className="form-error">{errors.rating}</span>}
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              placeholder="Describe the hotel..."
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label>Thumbnail URL</label>
            <input
              type="text"
              placeholder="https://images.unsplash.com/..."
              value={formData.thumbnail}
              onChange={(e) => handleChange('thumbnail', e.target.value)}
            />
            {errors.thumbnail && <span className="form-error">{errors.thumbnail}</span>}
          </div>

          <button type="submit" className="form-submit-btn" disabled={isLoading}>
            {isLoading ? 'Saving...' : hotel ? 'Update Hotel' : 'Create Hotel'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default HotelForm;
