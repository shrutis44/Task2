import { useState, useEffect } from 'react';

const CITIES = [
  'Ahmedabad', 'Bengaluru', 'Chennai', 'Delhi', 'Goa',
  'Gurgaon', 'Hyderabad', 'Jaipur', 'Kolkata', 'Mumbai', 'Noida', 'Pune',
];

const HotelFilters = ({ filters, onFilterChange, onReset }) => {
  const [local, setLocal] = useState({
    minPrice: '', maxPrice: '', minRating: '', maxRating: '', location: '',
  });

  useEffect(() => {
    setLocal({
      minPrice: filters.minPrice ?? '',
      maxPrice: filters.maxPrice ?? '',
      minRating: filters.minRating ?? '',
      maxRating: filters.maxRating ?? '',
      location: filters.location ?? '',
    });
  }, [filters]);

  const handleChange = (field, value) => {
    setLocal(prev => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    onFilterChange({
      minPrice: local.minPrice || '',
      maxPrice: local.maxPrice || '',
      minRating: local.minRating || '',
      maxRating: local.maxRating || '',
      location: local.location || '',
    });
  };

  return (
    <div className="hotel-filters">
      <div className="filters-grid">
        <div className="filter-group">
          <label>Min Price (₹)</label>
          <input
            type="number"
            placeholder="e.g. 1000"
            value={local.minPrice}
            onChange={(e) => handleChange('minPrice', e.target.value)}
            min="0"
          />
        </div>
        <div className="filter-group">
          <label>Max Price (₹)</label>
          <input
            type="number"
            placeholder="e.g. 10000"
            value={local.maxPrice}
            onChange={(e) => handleChange('maxPrice', e.target.value)}
            min="0"
          />
        </div>
        <div className="filter-group">
          <label>Min Rating</label>
          <input
            type="number"
            placeholder="e.g. 3.0"
            value={local.minRating}
            onChange={(e) => handleChange('minRating', e.target.value)}
            min="0"
            max="5"
            step="0.1"
          />
        </div>
        <div className="filter-group">
          <label>Max Rating</label>
          <input
            type="number"
            placeholder="e.g. 5.0"
            value={local.maxRating}
            onChange={(e) => handleChange('maxRating', e.target.value)}
            min="0"
            max="5"
            step="0.1"
          />
        </div>
        <div className="filter-group">
          <label>Location</label>
          <select
            value={local.location}
            onChange={(e) => handleChange('location', e.target.value)}
          >
            <option value="">All Locations</option>
            {CITIES.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="filter-actions">
        <button className="filter-reset-btn" onClick={onReset}>
          Reset
        </button>
        <button className="filter-apply-btn" onClick={handleApply}>
          Apply Filters
        </button>
      </div>
    </div>
  );
};

export default HotelFilters;
