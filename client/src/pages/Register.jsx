import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { UserPlus, Mail, Lock, User, Phone, Home, KeyRound, AlertCircle } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'tenant',
    phone: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await register(formData);
      if (user.role === 'owner') {
        navigate('/owner-dashboard');
      } else {
        navigate('/tenant-dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5 bg-light flex-grow-1 d-flex align-items-center">
      <div className="container" style={{ maxWidth: '500px' }}>
        <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="bg-primary text-white rounded-3 d-inline-flex p-3 mb-2 shadow-sm">
              <UserPlus size={28} />
            </div>
            <h3 className="fw-extrabold text-dark">Create Account</h3>
            <p className="text-muted fs-7">Join RentHub to explore or post property rentals</p>
          </div>

          {error && (
            <div className="alert alert-danger fs-7 d-flex align-items-center gap-2 mb-3">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleRegister}>
            {/* Account Role Selector */}
            <div className="mb-3">
              <label className="form-label fw-semibold fs-7 text-dark">I want to join as:</label>
              <div className="row g-2">
                <div className="col-6">
                  <input
                    type="radio"
                    className="btn-check"
                    name="role"
                    id="roleTenant"
                    value="tenant"
                    checked={formData.role === 'tenant'}
                    onChange={handleChange}
                  />
                  <label className="btn btn-outline-primary w-100 py-2 d-flex flex-column align-items-center gap-1 rounded-3" htmlFor="roleTenant">
                    <KeyRound size={20} />
                    <span className="fw-semibold fs-7">Tenant</span>
                  </label>
                </div>
                <div className="col-6">
                  <input
                    type="radio"
                    className="btn-check"
                    name="role"
                    id="roleOwner"
                    value="owner"
                    checked={formData.role === 'owner'}
                    onChange={handleChange}
                  />
                  <label className="btn btn-outline-primary w-100 py-2 d-flex flex-column align-items-center gap-1 rounded-3" htmlFor="roleOwner">
                    <Home size={20} />
                    <span className="fw-semibold fs-7">Property Owner</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold fs-7 text-dark">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light"><User size={16} className="text-muted" /></span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="John Doe"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold fs-7 text-dark">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light"><Mail size={16} className="text-muted" /></span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="john@example.com"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold fs-7 text-dark">Phone Number</label>
              <div className="input-group">
                <span className="input-group-text bg-light"><Phone size={16} className="text-muted" /></span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="+1 555-0199"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold fs-7 text-dark">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light"><Lock size={16} className="text-muted" /></span>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Min 6 characters"
                  name="password"
                  minLength="6"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary-gradient w-100 py-2.5 fw-bold mb-3">
              {loading ? <div className="spinner-border spinner-border-sm text-white" role="status"></div> : 'Create Account'}
            </button>
          </form>

          <div className="text-center mt-3">
            <p className="fs-7 text-muted mb-0">
              Already have an account?{' '}
              <Link to="/login" className="text-primary fw-bold text-decoration-none">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
