import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogIn, Mail, Lock, AlertCircle, Home, UserCheck, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await login(email, password);
      if (user.role === 'admin') {
        navigate('/admin-dashboard');
      } else if (user.role === 'owner') {
        navigate('/owner-dashboard');
      } else {
        navigate('/tenant-dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  return (
    <div className="py-5 bg-light flex-grow-1 d-flex align-items-center">
      <div className="container" style={{ maxWidth: '440px' }}>
        <div className="card border-0 shadow-lg rounded-4 p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="bg-primary text-white rounded-3 d-inline-flex p-3 mb-2 shadow-sm">
              <LogIn size={28} />
            </div>
            <h3 className="fw-extrabold text-dark">Welcome Back</h3>
            <p className="text-muted fs-7">Sign in to manage your house rentals & bookings</p>
          </div>

          {error && (
            <div className="alert alert-danger fs-7 d-flex align-items-center gap-2 mb-3">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label fw-semibold fs-7 text-dark">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light"><Mail size={16} className="text-muted" /></span>
                <input
                  type="email"
                  className="form-control"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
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
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary-gradient w-100 py-2.5 fw-bold mb-3">
              {loading ? <div className="spinner-border spinner-border-sm text-white" role="status"></div> : 'Sign In'}
            </button>
          </form>

          {/* Demo Quick Accounts */}
          <div className="border-top pt-3 mt-2 text-center">
            <small className="text-muted fw-bold d-block mb-2">⚡ Demo Quick Logins:</small>
            <div className="d-flex flex-wrap gap-1 justify-content-center">
              <button
                className="btn btn-outline-primary btn-sm rounded-pill fs-8 px-2 py-1 d-flex align-items-center gap-1"
                onClick={() => handleQuickLogin('tenant@houserent.com', 'tenant123')}
              >
                <UserCheck size={12} /> Tenant
              </button>
              <button
                className="btn btn-outline-info btn-sm rounded-pill fs-8 px-2 py-1 d-flex align-items-center gap-1"
                onClick={() => handleQuickLogin('owner@houserent.com', 'owner123')}
              >
                <Home size={12} /> Owner
              </button>
              <button
                className="btn btn-outline-dark btn-sm rounded-pill fs-8 px-2 py-1 d-flex align-items-center gap-1"
                onClick={() => handleQuickLogin('admin@houserent.com', 'admin123')}
              >
                <ShieldCheck size={12} /> Admin
              </button>
            </div>
          </div>

          <div className="text-center mt-4">
            <p className="fs-7 text-muted mb-0">
              Don't have an account yet?{' '}
              <Link to="/register" className="text-primary fw-bold text-decoration-none">
                Register Now
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
