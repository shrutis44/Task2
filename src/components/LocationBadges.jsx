const CITIES = [
  'All', 'Ahmedabad', 'Bengaluru', 'Chennai', 'Delhi', 'Goa',
  'Gurgaon', 'Hyderabad', 'Jaipur', 'Kolkata', 'Mumbai', 'Noida', 'Pune',
];

const LocationBadges = ({ selectedLocation, onLocationSelect }) => {
  return (
    <div className="location-badges">
      {CITIES.map(city => (
        <button
          key={city}
          className={`location-badge ${
            (city === 'All' && !selectedLocation) || city === selectedLocation
              ? 'active'
              : ''
          }`}
          onClick={() => onLocationSelect(city === 'All' ? '' : city)}
        >
          {city}
        </button>
      ))}
    </div>
  );
};

export default LocationBadges;
