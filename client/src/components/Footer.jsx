import React from 'react';
import { Home, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-custom">
      <div className="container">
        <div className="row g-4 mb-4">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="bg-primary text-white rounded-3 p-2 d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
                <Home size={20} />
              </div>
              <span className="fs-4 fw-bold text-white">RentHub</span>
            </div>
            <p className="text-muted pe-lg-4">
              Your modern full-stack house rental management platform. Connecting verified landlords with quality tenants effortlessly.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h5>Navigation</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 mt-3 fs-6">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/properties">Browse Properties</Link></li>
              <li><Link to="/login">Sign In</Link></li>
              <li><Link to="/register">Create Account</Link></li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h5>Property Types</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 mt-3 fs-6">
              <li><Link to="/properties?type=Apartment">Modern Apartments</Link></li>
              <li><Link to="/properties?type=Villa">Luxury Villas</Link></li>
              <li><Link to="/properties?type=Studio">Studio Flats</Link></li>
              <li><Link to="/properties?type=House">Family Houses</Link></li>
            </ul>
          </div>

          <div className="col-lg-3">
            <h5>Contact Support</h5>
            <ul className="list-unstyled d-flex flex-column gap-2 mt-3 fs-6 text-muted">
              <li className="d-flex align-items-center gap-2">
                <MapPin size={16} className="text-primary" /> 100 Real Estate Ave, NY 10001
              </li>
              <li className="d-flex align-items-center gap-2">
                <Phone size={16} className="text-primary" /> +1 (800) 555-RENT
              </li>
              <li className="d-flex align-items-center gap-2">
                <Mail size={16} className="text-primary" /> support@renthub.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-top border-secondary pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <small className="text-muted">
            &copy; {new Date().getFullYear()} RentHub Inc. All rights reserved.
          </small>
          <small className="text-muted d-flex align-items-center gap-1">
            Built with <Heart size={14} className="text-danger fill-danger" /> MERN Stack
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
