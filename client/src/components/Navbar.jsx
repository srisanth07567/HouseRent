import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Home, Search, PlusCircle, User, LogOut, ShieldCheck, KeyRound, CreditCard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-custom sticky-top py-3">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <div className="bg-primary text-white rounded-3 p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
            <Home size={22} />
          </div>
          <span className="brand-gradient">RentHub</span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-1">
            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3 text-dark" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold px-3 text-dark d-flex align-items-center gap-1" to="/properties">
                <Search size={16} /> Explore Properties
              </Link>
            </li>
            {user && (
              <li className="nav-item">
                <Link className="nav-link fw-semibold px-3 text-dark d-flex align-items-center gap-1" to="/billing">
                  <CreditCard size={16} className="text-primary" /> View Bills & Billing
                </Link>
              </li>
            )}
            {user && (user.role === 'owner' || user.role === 'admin') && (
              <li className="nav-item">
                <Link className="nav-link fw-semibold px-3 text-primary d-flex align-items-center gap-1" to="/add-property">
                  <PlusCircle size={16} /> Post Listing
                </Link>
              </li>
            )}
          </ul>

          <div className="d-flex align-items-center gap-3">
            {user ? (
              <div className="dropdown">
                <button
                  className="btn btn-light rounded-pill border d-flex align-items-center gap-2 px-3 py-2 dropdown-toggle shadow-sm"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                    alt={user.name}
                    className="rounded-circle"
                    style={{ width: '32px', height: '32px', objectFit: 'cover' }}
                  />
                  <span className="fw-semibold text-dark">{user.name}</span>
                  <span className="badge bg-primary-subtle text-primary rounded-pill text-uppercase fs-7 px-2">
                    {user.role}
                  </span>
                </button>

                <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-4 mt-2 p-2" style={{ minWidth: '220px' }}>
                  <li className="px-3 py-2 border-bottom">
                    <p className="fw-bold mb-0 text-dark">{user.name}</p>
                    <small className="text-muted">{user.email}</small>
                  </li>

                  <li>
                    <Link className="dropdown-menu-item dropdown-item rounded-2 py-2 d-flex align-items-center gap-2 mt-1" to="/billing">
                      <CreditCard size={16} className="text-primary" /> View Bills & Billing
                    </Link>
                  </li>

                  {user.role === 'tenant' && (
                    <li>
                      <Link className="dropdown-menu-item dropdown-item rounded-2 py-2 d-flex align-items-center gap-2" to="/tenant-dashboard">
                        <KeyRound size={16} className="text-primary" /> My Rental Requests
                      </Link>
                    </li>
                  )}

                  {(user.role === 'owner' || user.role === 'admin') && (
                    <li>
                      <Link className="dropdown-menu-item dropdown-item rounded-2 py-2 d-flex align-items-center gap-2 mt-1" to="/owner-dashboard">
                        <Home size={16} className="text-primary" /> My Property Listings
                      </Link>
                    </li>
                  )}

                  {user.role === 'admin' && (
                    <li>
                      <Link className="dropdown-menu-item dropdown-item rounded-2 py-2 d-flex align-items-center gap-2" to="/admin-dashboard">
                        <ShieldCheck size={16} className="text-danger" /> Admin Moderation
                      </Link>
                    </li>
                  )}

                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-danger rounded-2 py-2 d-flex align-items-center gap-2" onClick={handleLogout}>
                      <LogOut size={16} /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Link to="/login" className="btn btn-link text-decoration-none fw-semibold text-dark px-3">
                  Log In
                </Link>
                <Link to="/register" className="btn btn-primary-gradient px-4">
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
