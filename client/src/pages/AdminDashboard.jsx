import React, { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import { ShieldCheck, Users, Building, CheckCircle2, XCircle, Clock, Trash2, KeyRound } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProperties: 0,
    pendingProperties: 0,
    totalBookings: 0,
  });
  const [properties, setProperties] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('properties'); // 'properties' or 'users'

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [statsRes, propsRes, usersRes] = await Promise.all([
        axiosInstance.get('/admin/stats'),
        axiosInstance.get('/admin/properties'),
        axiosInstance.get('/admin/users'),
      ]);
      setStats(statsRes.data);
      setProperties(propsRes.data);
      setUsersList(usersRes.data);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleApprovalChange = async (propertyId, status) => {
    try {
      await axiosInstance.put(`/admin/properties/${propertyId}/approval`, { status });
      setProperties((prev) =>
        prev.map((p) => (p._id === propertyId ? { ...p, status } : p))
      );
      // Refresh stats
      const { data } = await axiosInstance.get('/admin/stats');
      setStats(data);
    } catch (err) {
      alert('Failed to update property status');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to remove this user from the system?')) {
      try {
        await axiosInstance.delete(`/admin/users/${userId}`);
        setUsersList((prev) => prev.filter((u) => u._id !== userId));
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  return (
    <div className="py-4 bg-light flex-grow-1">
      <div className="container">
        {/* Header */}
        <div className="mb-4">
          <span className="badge bg-danger-subtle text-danger rounded-pill px-3 py-1 fw-bold fs-7 mb-2">Admin Control Center</span>
          <h2 className="fw-extrabold text-dark mb-1 d-flex align-items-center gap-2">
            <ShieldCheck size={28} className="text-danger" /> Platform Moderation Dashboard
          </h2>
          <p className="text-muted">Oversee real estate listings, user permissions, and property approvals.</p>
        </div>

        {/* Analytics Row */}
        <div className="row g-3 mb-4">
          <div className="col-6 col-md-3">
            <div className="stat-card">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="text-muted fs-7 font-semibold">Total Users</span>
                <div className="stat-icon bg-primary-subtle text-primary"><Users size={20} /></div>
              </div>
              <h3 className="fw-extrabold text-dark mb-0">{stats.totalUsers}</h3>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="stat-card">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="text-muted fs-7 font-semibold">All Properties</span>
                <div className="stat-icon bg-info-subtle text-info"><Building size={20} /></div>
              </div>
              <h3 className="fw-extrabold text-dark mb-0">{stats.totalProperties}</h3>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="stat-card">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="text-muted fs-7 font-semibold">Pending Approval</span>
                <div className="stat-icon bg-warning-subtle text-warning"><Clock size={20} /></div>
              </div>
              <h3 className="fw-extrabold text-dark mb-0">{stats.pendingProperties}</h3>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="stat-card">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="text-muted fs-7 font-semibold">Total Bookings</span>
                <div className="stat-icon bg-success-subtle text-success"><KeyRound size={20} /></div>
              </div>
              <h3 className="fw-extrabold text-dark mb-0">{stats.totalBookings}</h3>
            </div>
          </div>
        </div>

        {/* Admin Navigation Tabs */}
        <ul className="nav nav-pills mb-4 bg-white p-2 rounded-3 border">
          <li className="nav-item">
            <button
              className={`nav-link fw-bold px-4 py-2 rounded-3 ${activeTab === 'properties' ? 'active bg-dark' : 'text-dark'}`}
              onClick={() => setActiveTab('properties')}
            >
              Property Listings Moderation ({properties.length})
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link fw-bold px-4 py-2 rounded-3 ${activeTab === 'users' ? 'active bg-dark' : 'text-dark'}`}
              onClick={() => setActiveTab('users')}
            >
              Registered Users ({usersList.length})
            </button>
          </li>
        </ul>

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : activeTab === 'properties' ? (
          /* Property Moderation Table */
          <div className="table-responsive custom-table">
            <table className="table mb-0 align-middle">
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Location</th>
                  <th>Owner</th>
                  <th>Rent</th>
                  <th>Status</th>
                  <th className="text-end">Approval Control</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((prop) => (
                  <tr key={prop._id}>
                    <td>
                      <div className="fw-bold text-dark">{prop.title}</div>
                      <small className="text-muted">{prop.type} • {prop.bedrooms} Bed</small>
                    </td>
                    <td className="fs-7 text-secondary">{prop.location?.area}, {prop.location?.city}</td>
                    <td>
                      <div className="fs-7 font-semibold text-dark">{prop.owner?.name || 'Unknown'}</div>
                      <small className="text-muted">{prop.owner?.email}</small>
                    </td>
                    <td className="fw-bold text-primary">${prop.price?.toLocaleString()}</td>
                    <td>
                      <span className={`badge badge-status badge-${prop.status}`}>{prop.status}</span>
                    </td>
                    <td className="text-end">
                      <div className="d-flex justify-content-end gap-1">
                        {prop.status !== 'approved' && (
                          <button
                            className="btn btn-sm btn-success rounded-pill px-3"
                            onClick={() => handleApprovalChange(prop._id, 'approved')}
                          >
                            <CheckCircle2 size={14} className="me-1" /> Approve
                          </button>
                        )}
                        {prop.status !== 'rejected' && (
                          <button
                            className="btn btn-sm btn-outline-danger rounded-pill px-3"
                            onClick={() => handleApprovalChange(prop._id, 'rejected')}
                          >
                            <XCircle size={14} className="me-1" /> Reject
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Registered Users Table */
          <div className="table-responsive custom-table">
            <table className="table mb-0 align-middle">
              <thead>
                <tr>
                  <th>User Profile</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Joined Date</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {usersList.map((usr) => (
                  <tr key={usr._id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={usr.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                          className="rounded-circle"
                          style={{ width: '36px', height: '36px', objectFit: 'cover' }}
                          alt=""
                        />
                        <span className="fw-bold text-dark">{usr.name}</span>
                      </div>
                    </td>
                    <td className="fs-7 text-secondary">{usr.email}</td>
                    <td className="fs-7 text-secondary">{usr.phone || 'N/A'}</td>
                    <td>
                      <span
                        className={`badge rounded-pill text-uppercase px-3 py-1 fs-8 ${
                          usr.role === 'admin'
                            ? 'bg-danger text-white'
                            : usr.role === 'owner'
                            ? 'bg-info text-dark'
                            : 'bg-primary text-white'
                        }`}
                      >
                        {usr.role}
                      </span>
                    </td>
                    <td className="fs-7 text-muted">{new Date(usr.createdAt).toLocaleDateString()}</td>
                    <td className="text-end">
                      {usr.role !== 'admin' && (
                        <button className="btn btn-sm btn-outline-danger rounded-circle p-2" onClick={() => handleDeleteUser(usr._id)}>
                          <Trash2 size={14} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
