import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';
import { KeyRound, Calendar, MapPin, DollarSign, Search, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const TenantDashboard = () => {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTenantBookings = async () => {
      try {
        const { data } = await axiosInstance.get('/bookings/my-bookings');
        setBookings(data);
      } catch (err) {
        console.error('Error fetching tenant bookings:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTenantBookings();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return <span className="badge badge-status badge-confirmed d-inline-flex align-items-center gap-1"><CheckCircle size={14} /> Confirmed</span>;
      case 'pending':
        return <span className="badge badge-status badge-pending d-inline-flex align-items-center gap-1"><Clock size={14} /> Pending Approval</span>;
      case 'rejected':
        return <span className="badge badge-status badge-rejected d-inline-flex align-items-center gap-1"><XCircle size={14} /> Rejected</span>;
      default:
        return <span className="badge bg-secondary text-white">{status}</span>;
    }
  };

  return (
    <div className="py-4 bg-light flex-grow-1">
      <div className="container">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-1 fw-bold fs-7 mb-2">Tenant Portal</span>
            <h2 className="fw-extrabold text-dark mb-1">My Rental Requests</h2>
            <p className="text-muted mb-0">Track application statuses and move-in details.</p>
          </div>
          <Link to="/properties" className="btn btn-primary-gradient mt-3 mt-md-0 d-inline-flex align-items-center gap-2">
            <Search size={16} /> Explore More Homes
          </Link>
        </div>

        {/* Bookings List */}
        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading bookings...</span>
            </div>
          </div>
        ) : bookings.length > 0 ? (
          <div className="row g-4">
            {bookings.map((booking) => (
              <div key={booking._id} className="col-12">
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden p-4">
                  <div className="row align-items-center g-3">
                    <div className="col-md-3">
                      <img
                        src={booking.property?.images?.[0] || 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80'}
                        alt={booking.property?.title}
                        className="rounded-3 w-100"
                        style={{ height: '140px', objectFit: 'cover' }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';
                        }}
                      />
                    </div>
                    <div className="col-md-6">
                      <div className="d-flex align-items-center gap-2 mb-2">
                        {getStatusBadge(booking.status)}
                        <span className="text-muted fs-7">Requested on {new Date(booking.createdAt).toLocaleDateString()}</span>
                      </div>
                      <h5 className="fw-bold text-dark mb-1">
                        <Link to={`/properties/${booking.property?._id}`} className="text-dark text-decoration-none hover-primary">
                          {booking.property?.title || 'Rental Property'}
                        </Link>
                      </h5>
                      <p className="text-muted fs-7 mb-2 d-flex align-items-center gap-1">
                        <MapPin size={14} className="text-primary" />
                        {booking.property?.location?.address}, {booking.property?.location?.city}
                      </p>

                      <div className="d-flex align-items-center gap-3 fs-7 text-secondary">
                        <span><Calendar size={14} className="me-1" /> Move-in: {new Date(booking.startDate).toLocaleDateString()}</span>
                        <span><Calendar size={14} className="me-1" /> End: {new Date(booking.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="col-md-3 text-md-end border-start-md pt-3 pt-md-0">
                      <div className="text-muted fs-7">Estimated Total</div>
                      <h4 className="fw-extrabold text-primary mb-2">${booking.totalAmount?.toLocaleString()}</h4>

                      {booking.owner && (
                        <div className="bg-light p-2 rounded-3 text-start fs-7">
                          <strong className="d-block text-dark">Landlord: {booking.owner.name}</strong>
                          <span className="text-muted">{booking.owner.email}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5 bg-white rounded-4 border p-4">
            <KeyRound size={48} className="text-muted mb-3" />
            <h5 className="fw-bold text-dark">No rental requests yet</h5>
            <p className="text-muted fs-7">Browse available houses and submit your first rental proposal.</p>
            <Link to="/properties" className="btn btn-primary-gradient btn-sm px-4 rounded-pill">
              Browse Properties
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default TenantDashboard;
