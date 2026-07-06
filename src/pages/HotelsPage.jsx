import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LuPlus, LuSearch, LuSlidersHorizontal, LuX, LuHotel } from 'react-icons/lu';
import { getAllHotels, createHotel, updateHotel, deleteHotel } from '../api/hotelApi';
import HotelCard from '../components/HotelCard';
import HotelFilters from '../components/HotelFilters';
import SortDropdown from '../components/SortDropdown';
import Pagination from '../components/Pagination';
import HotelForm from '../components/HotelForm';
import LocationBadges from '../components/LocationBadges';
import { SkeletonGrid } from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const ITEMS_PER_PAGE = 12;

const HotelsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [hotels, setHotels] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('order_by') || '');
  const [showFilters, setShowFilters] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    minRating: '',
    maxRating: '',
    location: searchParams.get('location') || '',
  });

  const fetchHotels = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};

      if (searchQuery) params.search = searchQuery;
      if (filters.location) params.location = filters.location;
      if (filters.minPrice) params.min_price = filters.minPrice;
      if (filters.maxPrice) params.max_price = filters.maxPrice;
      if (filters.minRating) params.min_rating = filters.minRating;
      if (filters.maxRating) params.max_rating = filters.maxRating;
      if (sortBy) params.order_by = sortBy;

      params.limit = ITEMS_PER_PAGE;
      params.skip = (currentPage - 1) * ITEMS_PER_PAGE;

      const data = await getAllHotels(params);
      setHotels(data.data || []);
      setTotalCount(data.count || 0);
    } catch (err) {
      console.error('Failed to fetch hotels:', err);
      setToast({ message: 'Failed to fetch hotels. Please try again.', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, [searchQuery, filters, sortBy, currentPage]);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  // Sync URL params on mount
  useEffect(() => {
    const search = searchParams.get('search') || '';
    const location = searchParams.get('location') || '';
    const order = searchParams.get('order_by') || '';
    if (search) setSearchQuery(search);
    if (location) setFilters(prev => ({ ...prev, location }));
    if (order) setSortBy(order);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    const params = {};
    if (searchQuery) params.search = searchQuery;
    if (sortBy) params.order_by = sortBy;
    if (filters.location) params.location = filters.location;
    setSearchParams(params);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    setShowFilters(false);
  };

  const handleFilterReset = () => {
    setFilters({ minPrice: '', maxPrice: '', minRating: '', maxRating: '', location: '' });
    setCurrentPage(1);
    setShowFilters(false);
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    setCurrentPage(1);
  };

  const handleLocationSelect = (location) => {
    setFilters(prev => ({ ...prev, location }));
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateHotel = async (hotelData) => {
    setFormLoading(true);
    try {
      await createHotel(hotelData);
      setToast({ message: 'Hotel created successfully!', type: 'success' });
      setShowForm(false);
      fetchHotels();
    } catch (err) {
      console.error('Failed to create hotel:', err);
      setToast({ message: 'Failed to create hotel. Please try again.', type: 'error' });
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateHotel = async (hotelData) => {
    if (!editingHotel) return;
    setFormLoading(true);
    try {
      await updateHotel(editingHotel.id, hotelData);
      setToast({ message: 'Hotel updated successfully!', type: 'success' });
      setEditingHotel(null);
      setShowForm(false);
      fetchHotels();
    } catch (err) {
      console.error('Failed to update hotel:', err);
      setToast({ message: 'Failed to update hotel. Please try again.', type: 'error' });
    } finally {
      setFormLoading(false);
    }
  };

  const handleFormSubmit = (hotelData) => {
    if (editingHotel) {
      handleUpdateHotel(hotelData);
    } else {
      handleCreateHotel(hotelData);
    }
  };

  const activeFilterCount = [
    filters.minPrice,
    filters.maxPrice,
    filters.minRating,
    filters.maxRating,
    filters.location,
  ].filter(Boolean).length;

  return (
    <div className="hotels-page">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Page Header */}
      <div className="hotels-page-header">
        <div className="container">
          <h1 className="page-title">
            <LuHotel className="page-title-icon" />
            Explore Hotels
          </h1>
          <p className="page-subtitle">
            Discover {totalCount} amazing hotels across India
          </p>
        </div>
      </div>

      <div className="container">
        {/* Search & Controls Bar */}
        <div className="controls-bar">
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-input-wrapper">
              <LuSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search hotels by name or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
                id="hotels-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                >
                  <LuX />
                </button>
              )}
            </div>
            <button type="submit" className="search-btn">
              Search
            </button>
          </form>

          <div className="controls-right">
            <button
              className={`filter-toggle-btn ${showFilters ? 'active' : ''}`}
              onClick={() => setShowFilters(!showFilters)}
              id="filter-toggle-btn"
            >
              <LuSlidersHorizontal />
              Filters
              {activeFilterCount > 0 && (
                <span className="filter-count">{activeFilterCount}</span>
              )}
            </button>

            <SortDropdown sortBy={sortBy} onSortChange={handleSortChange} />

            <button
              className="add-hotel-btn"
              onClick={() => {
                setEditingHotel(null);
                setShowForm(true);
              }}
              id="add-hotel-btn"
            >
              <LuPlus />
              Add Hotel
            </button>
          </div>
        </div>

        {/* Location Badges */}
        <LocationBadges
          selectedLocation={filters.location}
          onLocationSelect={handleLocationSelect}
        />

        {/* Filters Panel */}
        {showFilters && (
          <div className="filters-panel animate-fadeIn">
            <HotelFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onReset={handleFilterReset}
            />
          </div>
        )}

        {/* Results Info */}
        <div className="results-info">
          <span>
            {loading
              ? 'Loading...'
              : `Showing ${hotels.length} of ${totalCount} hotels`}
          </span>
          {(searchQuery || activeFilterCount > 0) && (
            <button
              className="clear-all-btn"
              onClick={() => {
                setSearchQuery('');
                handleFilterReset();
                setSortBy('');
                setSearchParams({});
              }}
            >
              Clear All
            </button>
          )}
        </div>

        {/* Hotel Grid */}
        {loading ? (
          <SkeletonGrid count={ITEMS_PER_PAGE} />
        ) : hotels.length > 0 ? (
          <div className="hotel-grid">
            {hotels.map((hotel, index) => (
              <div
                key={hotel.id}
                className="animate-fadeInUp"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <HotelCard hotel={hotel} />
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <LuSearch className="no-results-icon" />
            <h3>No hotels found</h3>
            <p>Try adjusting your search or filters</p>
            <button
              className="reset-btn"
              onClick={() => {
                setSearchQuery('');
                handleFilterReset();
                setSortBy('');
              }}
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {!loading && totalCount > ITEMS_PER_PAGE && (
          <Pagination
            currentPage={currentPage}
            totalItems={totalCount}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={handlePageChange}
          />
        )}
      </div>

      {/* Hotel Form Modal */}
      {showForm && (
        <HotelForm
          hotel={editingHotel}
          onSubmit={handleFormSubmit}
          onClose={() => {
            setShowForm(false);
            setEditingHotel(null);
          }}
          isLoading={formLoading}
        />
      )}
    </div>
  );
};

export default HotelsPage;
