import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';
import {
  MapPin,
  Bed,
  Bath,
  Maximize2,
  Calendar,
  CheckCircle2,
  User,
  Phone,
  Mail,
  ArrowLeft,
  CalendarDays,
  Send,
  AlertCircle,
} from 'lucide-react';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');

  // Booking Form State
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingStatus, setBookingStatus] = useState(null);

  useEffect(() => {
    const fetchPropertyDetail = async () => {
      try {
        const { data } = await axiosInstance.get(`/properties/${id}`);
        setProperty(data);
        if (data.images && data.images.length > 0) {
          setSelectedImage(data.images[0]);
        }
      } catch (err) {
        console.error('Error fetching property:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPropertyDetail();
  }, [id]);

  const calculateTotal = () => {
    if (!startDate || !endDate || !property) return property?.price || 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
    const validMonths = months > 0 ? months : 1;
    return validMonths * property.price;
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role !== 'tenant') {
      setBookingStatus({ type: 'danger', message: 'Only registered tenants can send rental requests.' });
      return;
    }

    setBookingLoading(true);
    setBookingStatus(null);

    try {
      await axiosInstance.post('/bookings', {
        propertyId: property._id,
        startDate,
        endDate,
        totalAmount: calculateTotal(),
        message,
      });

      setBookingStatus({
        type: 'success',
        message: 'Rental booking request submitted successfully! Landlord will review your request.',
      });
      // Reset form
      setStartDate('');
      setEndDate('');
      setMessage('');
    } catch (err) {
      setBookingStatus({
        type: 'danger',
        message: err.response?.data?.message || 'Failed to submit booking request.',
      });
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5 my-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading property...</span>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container py-5 text-center">
        <h4>Property not found</h4>
        <Link to="/properties" className="btn btn-primary mt-3">Back to Properties</Link>
      </div>
    );
  }

  return (
    <div className="py-4 bg-light flex-grow-1">
      <div className="container">
        {/* Back Link */}
        <Link to="/properties" className="btn btn-link text-decoration-none text-muted p-0 mb-3 d-inline-flex align-items-center gap-1">
          <ArrowLeft size={16} /> Back to Search Results
        </Link>

        {/* Title & Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <span className="badge bg-primary-subtle text-primary text-uppercase px-3 py-2 rounded-pill font-semibold fs-7 mb-2">
              {property.type}
            </span>
            <h2 className="fw-extrabold text-dark mb-1">{property.title}</h2>
            <p className="text-muted mb-0 d-flex align-items-center gap-1 fs-6">
              <MapPin size={18} className="text-primary" />
              {property.location?.address}, {property.location?.area}, {property.location?.city}
            </p>
          </div>
          <div className="mt-3 mt-md-0 text-md-end">
            <h2 className="fw-extrabold text-primary mb-0">${property.price.toLocaleString()}</h2>
            <small className="text-muted">Per Month (USD)</small>
          </div>
        </div>

        {/* Image Gallery */}
        {(() => {
          const fallbackImage = 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';
          const propertyImages = (property.images && property.images.length > 0) ? property.images : [fallbackImage];
          const activeImage = selectedImage || propertyImages[0] || fallbackImage;

          return (
            <div className="row g-3 mb-4">
              <div className="col-lg-8">
                <div className="rounded-4 overflow-hidden shadow-sm" style={{ height: '420px', background: '#000' }}>
                  <img
                    src={activeImage}
                    alt={property.title}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImage;
                    }}
                  />
                </div>
              </div>
              <div className="col-lg-4 d-flex flex-column gap-2">
                <div className="row g-2">
                  {propertyImages.map((img, idx) => (
                    <div key={idx} className="col-6">
                      <div
                        className={`rounded-3 overflow-hidden border ${activeImage === img ? 'border-primary border-3' : 'border-light'}`}
                        style={{ height: '100px', cursor: 'pointer' }}
                        onClick={() => setSelectedImage(img)}
                      >
                        <img
                          src={img}
                          alt={`Gallery preview ${idx + 1}`}
                          className="w-100 h-100"
                          style={{ objectFit: 'cover' }}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = fallbackImage;
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Details & Booking Layout */}
        <div className="row g-4">
          {/* Main Info */}
          <div className="col-lg-8">
            {/* Overview Badges */}
            <div className="bg-white p-4 rounded-4 border mb-4 shadow-sm">
              <h5 className="fw-bold mb-3 text-dark">Property Key Features</h5>
              <div className="row g-3 text-center">
                <div className="col-3">
                  <div className="p-3 bg-light rounded-3">
                    <Bed size={24} className="text-primary mb-1" />
                    <div className="fw-bold text-dark fs-5">{property.bedrooms}</div>
                    <small className="text-muted">Bedrooms</small>
                  </div>
                </div>
                <div className="col-3">
                  <div className="p-3 bg-light rounded-3">
                    <Bath size={24} className="text-primary mb-1" />
                    <div className="fw-bold text-dark fs-5">{property.bathrooms}</div>
                    <small className="text-muted">Bathrooms</small>
                  </div>
                </div>
                <div className="col-3">
                  <div className="p-3 bg-light rounded-3">
                    <Maximize2 size={24} className="text-primary mb-1" />
                    <div className="fw-bold text-dark fs-5">{property.areaSqFt}</div>
                    <small className="text-muted">Sq Ft</small>
                  </div>
                </div>
                <div className="col-3">
                  <div className="p-3 bg-light rounded-3">
                    <Calendar size={24} className="text-primary mb-1" />
                    <div className="fw-bold text-dark fs-5">Immediate</div>
                    <small className="text-muted">Occupancy</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-4 rounded-4 border mb-4 shadow-sm">
              <h5 className="fw-bold mb-3 text-dark">Description</h5>
              <p className="text-secondary leading-relaxed mb-0" style={{ whiteSpace: 'pre-line' }}>
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="bg-white p-4 rounded-4 border mb-4 shadow-sm">
              <h5 className="fw-bold mb-3 text-dark">Amenities & Facilities</h5>
              <div className="row g-3">
                {property.amenities && property.amenities.map((item, idx) => (
                  <div key={idx} className="col-6 col-md-4 d-flex align-items-center gap-2">
                    <CheckCircle2 size={18} className="text-success" />
                    <span className="fw-semibold text-dark fs-7">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Landlord Contact */}
            {property.owner && (
              <div className="bg-white p-4 rounded-4 border shadow-sm">
                <h5 className="fw-bold mb-3 text-dark">Property Owner Information</h5>
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={property.owner.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                    alt={property.owner.name}
                    className="rounded-circle border"
                    style={{ width: '56px', height: '56px', objectFit: 'cover' }}
                  />
                  <div>
                    <h6 className="fw-bold mb-1 text-dark">{property.owner.name}</h6>
                    <p className="text-muted fs-7 mb-0 d-flex align-items-center gap-3">
                      <span><Mail size={14} className="me-1" /> {property.owner.email}</span>
                      {property.owner.phone && (
                        <span><Phone size={14} className="me-1" /> {property.owner.phone}</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Booking Sidebar Form */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-lg rounded-4 sticky-top" style={{ top: '100px' }}>
              <div className="card-body p-4">
                <h5 className="fw-bold mb-1 text-dark">Request Rental Booking</h5>
                <p className="text-muted fs-7 mb-3">Send move-in proposal directly to owner</p>

                {bookingStatus && (
                  <div className={`alert alert-${bookingStatus.type} fs-7 rounded-3 py-2 px-3 mb-3 d-flex align-items-center gap-2`}>
                    <AlertCircle size={16} /> {bookingStatus.message}
                  </div>
                )}

                <form onSubmit={handleBookingSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold fs-7 text-muted">Proposed Move-in Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold fs-7 text-muted">Lease End Date</label>
                    <input
                      type="date"
                      className="form-control"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold fs-7 text-muted">Message to Landlord (Optional)</label>
                    <textarea
                      rows="3"
                      className="form-control fs-7"
                      placeholder="Introduce yourself, job details, move-in preferences..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="bg-light p-3 rounded-3 mb-3">
                    <div className="d-flex justify-content-between text-muted fs-7 mb-1">
                      <span>Monthly Rent:</span>
                      <span>${property.price.toLocaleString()}</span>
                    </div>
                    <div className="d-flex justify-content-between text-muted fs-7 mb-2">
                      <span>Estimated Total:</span>
                      <span>${calculateTotal().toLocaleString()}</span>
                    </div>
                    <hr className="my-2" />
                    <div className="d-flex justify-content-between fw-bold text-dark">
                      <span>Due Upon Booking:</span>
                      <span className="text-primary">${property.price.toLocaleString()}</span>
                    </div>
                  </div>

                  {user ? (
                    user.role === 'tenant' ? (
                      <button
                        type="submit"
                        disabled={bookingLoading}
                        className="btn btn-primary-gradient w-100 py-2 d-flex align-items-center justify-content-center gap-2"
                      >
                        {bookingLoading ? (
                          <div className="spinner-border spinner-border-sm text-white" role="status"></div>
                        ) : (
                          <>
                            <Send size={16} /> Submit Rental Request
                          </>
                        )}
                      </button>
                    ) : (
                      <div className="alert alert-secondary fs-7 text-center mb-0">
                        You are logged in as <strong>{user.role}</strong>. Only tenant accounts can book properties.
                      </div>
                    )
                  ) : (
                    <Link to="/login" className="btn btn-primary-gradient w-100 py-2 text-center">
                      Sign in as Tenant to Book
                    </Link>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
