import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  LuArrowLeft,
  LuMapPin,
  LuIndianRupee,
  LuStar,
  LuPencil,
  LuTrash2,
  LuHotel,
} from 'react-icons/lu';
import { getHotelById, deleteHotel, updateHotel } from '../api/hotelApi';
import PhotoGallery from '../components/PhotoGallery';
import StarRating from '../components/StarRating';
import HotelForm from '../components/HotelForm';
import Toast from '../components/Toast';
import { LoadingSpinner } from '../components/LoadingSpinner';

const HotelDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchHotel = async () => {
      setLoading(true);
      try {
        const data = await getHotelById(id);
        setHotel(data.data || data);
      } catch (err) {
        console.error('Failed to fetch hotel:', err);
        setError('Hotel not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };
    fetchHotel();
  }, [id]);

  const handleUpdate = async (hotelData) => {
    setFormLoading(true);
    try {
      await updateHotel(id, hotelData);
      const updated = await getHotelById(id);
      setHotel(updated.data || updated);
      setShowEditForm(false);
      setToast({ message: 'Hotel updated successfully!', type: 'success' });
    } catch (err) {
      console.error('Failed to update hotel:', err);
      setToast({ message: 'Failed to update hotel.', type: 'error' });
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteHotel(id);
      setToast({ message: 'Hotel deleted successfully!', type: 'success' });
      setTimeout(() => navigate('/hotels'), 1500);
    } catch (err) {
      console.error('Failed to delete hotel:', err);
      setToast({ message: 'Failed to delete hotel.', type: 'error' });
      setShowDeleteConfirm(false);
    }
  };

  if (loading) {
    return (
      <div className="detail-loading">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className="detail-error">
        <LuHotel className="error-icon" />
        <h2>{error || 'Hotel not found'}</h2>
        <Link to="/hotels" className="back-btn">
          <LuArrowLeft /> Back to Hotels
        </Link>
      </div>
    );
  }

  return (
    <div className="hotel-detail-page">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Breadcrumb */}
      <div className="detail-breadcrumb">
        <div className="container">
          <Link to="/hotels" className="back-link">
            <LuArrowLeft /> Back to Hotels
          </Link>
        </div>
      </div>

      <div className="container">
        <div className="detail-content">
          {/* Photo Gallery */}
          <div className="detail-gallery">
            <PhotoGallery
              photos={hotel.photos || [hotel.thumbnail]}
              hotelName={hotel.name}
            />
          </div>

          {/* Hotel Info */}
          <div className="detail-info">
            <div className="detail-header">
              <div>
                <h1 className="detail-name">{hotel.name}</h1>
                <div className="detail-location">
                  <LuMapPin />
                  <span>{hotel.location}</span>
                </div>
              </div>
              <div className="detail-actions">
                <button
                  className="edit-btn"
                  onClick={() => setShowEditForm(true)}
                  id="edit-hotel-btn"
                >
                  <LuPencil /> Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => setShowDeleteConfirm(true)}
                  id="delete-hotel-btn"
                >
                  <LuTrash2 /> Delete
                </button>
              </div>
            </div>

            <div className="detail-meta">
              <div className="detail-price">
                <LuIndianRupee />
                <span className="price-value">
                  {parseFloat(hotel.price).toLocaleString('en-IN')}
                </span>
                <span className="price-unit">/ night</span>
              </div>
              <div className="detail-rating">
                <StarRating rating={hotel.rating} size={20} />
              </div>
            </div>

            <div className="detail-divider" />

            <div className="detail-description">
              <h3>About this hotel</h3>
              <p>{hotel.description}</p>
            </div>

            <div className="detail-divider" />

            <div className="detail-highlights">
              <h3>Highlights</h3>
              <div className="highlights-grid">
                <div className="highlight-item">
                  <LuStar className="highlight-icon" />
                  <div>
                    <strong>{hotel.rating}</strong>
                    <span>Guest Rating</span>
                  </div>
                </div>
                <div className="highlight-item">
                  <LuMapPin className="highlight-icon" />
                  <div>
                    <strong>{hotel.location}</strong>
                    <span>Location</span>
                  </div>
                </div>
                <div className="highlight-item">
                  <LuIndianRupee className="highlight-icon" />
                  <div>
                    <strong>₹{parseFloat(hotel.price).toLocaleString('en-IN')}</strong>
                    <span>Per Night</span>
                  </div>
                </div>
                <div className="highlight-item">
                  <LuHotel className="highlight-icon" />
                  <div>
                    <strong>ID #{hotel.id}</strong>
                    <span>Hotel ID</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Form Modal */}
      {showEditForm && (
        <HotelForm
          hotel={hotel}
          onSubmit={handleUpdate}
          onClose={() => setShowEditForm(false)}
          isLoading={formLoading}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
          <div
            className="delete-confirm-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Delete Hotel</h3>
            <p>
              Are you sure you want to delete <strong>{hotel.name}</strong>? This
              action cannot be undone.
            </p>
            <div className="delete-confirm-actions">
              <button
                className="cancel-btn"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </button>
              <button className="confirm-delete-btn" onClick={handleDelete}>
                <LuTrash2 /> Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HotelDetailPage;
