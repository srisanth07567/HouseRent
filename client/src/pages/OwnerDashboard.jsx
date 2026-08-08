import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';
import { Home, PlusCircle, Edit, Trash2, CheckCircle, XCircle, Clock, MapPin, User, Calendar, AlertCircle } from 'lucide-react';

const OwnerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [myProperties, setMyProperties] = useState([]);
  const [tenantRequests, setTenantRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('listings'); // 'listings' or 'requests'

  const fetchData = async () => {
    setLoading(true);
    try {
      const [propsRes, requestsRes] = await Promise.all([
        axiosInstance.get('/properties/my-listings'),
        axiosInstance.get('/bookings/owner-requests'),
      ]);
      setMyProperties(propsRes.data);
      setTenantRequests(requestsRes.data);
    } catch (err) {
      console.error('Error loading owner dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteProperty = async (id) => {
    if (window.confirm('Are you sure you want to delete this property listing?')) {
      try {
        await axiosInstance.delete(`/properties/${id}`);
        setMyProperties((prev) => prev.filter((p) => p._id !== id));
      } catch (err) {
        alert('Error deleting property');
      }
    }
  };

  const handleBookingAction = async (bookingId, newStatus) => {
    try {
      await axiosInstance.put(`/bookings/${bookingId}/status`, { status: newStatus });
      setTenantRequests((prev) =>
        prev.map((b) => (b._id === bookingId ? { ...b, status: newStatus } : b))
      );
    } catch (err) {
      alert('Failed to update booking status');
    }
  };

  return (
    <div className="py-4 bg-light flex-grow-1">
      <div className="container">
        {/* Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
          <div>
            <span className="badge bg-info-subtle text-info rounded-pill px-3 py-1 fw-bold fs-7 mb-2">Owner Portal</span>
            <h2 className="fw-extrabold text-dark mb-1">Landlord Dashboard</h2>
            <p className="text-muted mb-0">Manage your real estate listings and tenant rental applications.</p>
          </div>
          <Link to="/add-property" className="btn btn-primary-gradient mt-3 mt-md-0 d-inline-flex align-items-center gap-2">
            <PlusCircle size={18} /> Post New Listing
          </Link>
        </div>

        {/* Dashboard Tabs */}
        <ul className="nav nav-pills mb-4 bg-white p-2 rounded-3 border">
          <li className="nav-item">
            <button
              className={`nav-link fw-bold px-4 py-2 rounded-3 ${activeTab === 'listings' ? 'active bg-primary' : 'text-dark'}`}
              onClick={() => setActiveTab('listings')}
            >
              My Listings ({myProperties.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link fw-bold px-4 py-2 rounded-3 ${activeTab === 'requests' ? 'active bg-primary' : 'text-dark'}`}
              onClick={() => setActiveTab('requests')}
            >
              Tenant Applications ({tenantRequests.length})
            </button>
          </li>
        </ul>

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : activeTab === 'listings' ? (
          /* My Listings Tab */
          myProperties.length > 0 ? (
            <div className="row g-4">
              {myProperties.map((prop) => (
                <div key={prop._id} className="col-md-6 col-lg-4">
                  <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
                    <img
                      src={prop.images?.[0] || 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80'}
                      alt={prop.title}
                      style={{ height: '200px', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <div className="card-body p-4 d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className={`badge badge-status ${prop.status === 'approved' ? 'badge-approved' : 'badge-pending'}`}>
                          {prop.status}
                        </span>
                        <span className="fw-bold text-primary">${prop.price?.toLocaleString()}/mo</span>
                      </div>

                      <h5 className="fw-bold text-dark mb-2 text-truncate">{prop.title}</h5>
                      <p className="text-muted fs-7 mb-3">
                        <MapPin size={14} className="text-primary me-1" />
                        {prop.location?.area}, {prop.location?.city}
                      </p>

                      <div className="d-flex gap-2 mt-auto pt-3 border-top">
                        <Link to={`/properties/${prop._id}`} className="btn btn-sm btn-outline-secondary flex-grow-1">
                          View
                        </Link>
                        <Link to={`/edit-property/${prop._id}`} className="btn btn-sm btn-outline-primary flex-grow-1">
                          <Edit size={14} className="me-1" /> Edit
                        </Link>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteProperty(prop._id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5 bg-white rounded-4 border p-4">
              <Home size={48} className="text-muted mb-3" />
              <h5 className="fw-bold text-dark">No properties listed yet</h5>
              <p className="text-muted fs-7">Create your first house listing to start receiving tenants.</p>
              <Link to="/add-property" className="btn btn-primary-gradient btn-sm px-4">
                Post First Listing
              </Link>
            </div>
          )
        ) : (
          /* Tenant Requests Tab */
          tenantRequests.length > 0 ? (
            <div className="table-responsive custom-table">
              <table className="table mb-0 align-middle">
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Applicant Tenant</th>
                    <th>Rental Dates</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tenantRequests.map((req) => (
                    <tr key={req._id}>
                      <td>
                        <div className="fw-bold text-dark">{req.property?.title || 'Property'}</div>
                        <small className="text-muted">{req.property?.location?.city}</small>
                      </td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={req.tenant?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                            className="rounded-circle"
                            style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                            alt=""
                          />
                          <div>
                            <div className="fw-semibold text-dark fs-7">{req.tenant?.name}</div>
                            <small className="text-muted">{req.tenant?.email}</small>
                          </div>
                        </div>
                      </td>
                      <td className="fs-7">
                        <div>From: {new Date(req.startDate).toLocaleDateString()}</div>
                        <div>To: {new Date(req.endDate).toLocaleDateString()}</div>
                      </td>
                      <td className="fw-bold text-primary">${req.totalAmount?.toLocaleString()}</td>
                      <td>
                        <span className={`badge badge-status badge-${req.status}`}>{req.status}</span>
                      </td>
                      <td className="text-end">
                        {req.status === 'pending' ? (
                          <div className="d-flex justify-content-end gap-1">
                            <button
                              className="btn btn-sm btn-success rounded-pill px-3"
                              onClick={() => handleBookingAction(req._id, 'confirmed')}
                            >
                              <CheckCircle size={14} className="me-1" /> Confirm
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger rounded-pill px-3"
                              onClick={() => handleBookingAction(req._id, 'rejected')}
                            >
                              <XCircle size={14} className="me-1" /> Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-muted fs-7">Decision Saved</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-5 bg-white rounded-4 border p-4">
              <Clock size={48} className="text-muted mb-3" />
              <h5 className="fw-bold text-dark">No tenant applications received yet</h5>
              <p className="text-muted fs-7">Applications sent by interested tenants will appear here.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;
