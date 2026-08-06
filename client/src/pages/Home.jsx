import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import PropertyCard from '../components/PropertyCard';
import { Search, ShieldCheck, Zap, Sparkles, Building, ChevronRight, ArrowRight } from 'lucide-react';

const Home = () => {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const { data } = await axiosInstance.get('/properties');
        setFeaturedProperties(data.slice(0, 6)); // Display top 6
      } catch (err) {
        console.error('Error fetching properties:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    let url = `/properties?search=${encodeURIComponent(searchQuery)}`;
    if (selectedType !== 'All') {
      url += `&type=${selectedType}`;
    }
    navigate(url);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-wrapper text-center text-md-start">
        <div className="container">
          <div className="row align-items-center g-5 py-4">
            <div className="col-lg-7">
              <span className="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-2 fs-7 fw-bold mb-3 d-inline-flex align-items-center gap-1">
                <Sparkles size={14} /> Next-Gen Rental Ecosystem
              </span>
              <h1 className="hero-title mb-4">
                Discover & Rent Your Next <span className="text-info">Dream Home</span>
              </h1>
              <p className="hero-subtitle mb-4">
                Explore thousands of verified house listings, transparent landlord profiles, and seamless online booking management.
              </p>

              {/* Search Bar Widget */}
              <form onSubmit={handleHeroSearch} className="bg-white p-2 rounded-4 shadow-lg d-flex flex-column flex-sm-row gap-2 border">
                <div className="d-flex align-items-center px-3 py-2 flex-grow-1 border-end border-sm-none">
                  <Search size={20} className="text-muted me-2" />
                  <input
                    type="text"
                    className="form-control border-0 shadow-none ps-0"
                    placeholder="City, area, or property name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="d-flex align-items-center px-3 py-2 border-end border-sm-none" style={{ minWidth: '150px' }}>
                  <Building size={20} className="text-muted me-2" />
                  <select
                    className="form-select border-0 shadow-none ps-0 bg-transparent"
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                  >
                    <option value="All">All Types</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Villa</option>
                    <option value="Studio">Studio</option>
                    <option value="House">House</option>
                  </select>
                </div>

                <button type="submit" className="btn btn-primary-gradient px-4 py-3 d-flex align-items-center justify-content-center gap-2">
                  <span>Search</span> <ArrowRight size={18} />
                </button>
              </form>

              <div className="d-flex align-items-center gap-4 mt-4 text-slate-300 fs-7">
                <div><strong className="text-white fs-5">1,200+</strong> Active Properties</div>
                <div><strong className="text-white fs-5">99.4%</strong> Approval Rate</div>
                <div><strong className="text-white fs-5">4.9 ★</strong> Tenant Rating</div>
              </div>
            </div>

            <div className="col-lg-5 d-none d-lg-block">
              <div className="position-relative">
                <img
                  src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
                  alt="Modern House"
                  className="img-fluid rounded-4 shadow-lg border border-secondary"
                  style={{ transform: 'rotate(2deg)' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-5 container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4">
          <div>
            <span className="text-primary fw-bold text-uppercase fs-7 tracking-wider">Top Selections</span>
            <h2 className="fw-extrabold text-dark mb-0">Featured Rental Properties</h2>
          </div>
          <Link to="/properties" className="btn btn-link text-primary text-decoration-none fw-bold d-flex align-items-center gap-1 p-0 mt-2 mt-md-0">
            View All Properties <ChevronRight size={18} />
          </Link>
        </div>

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading properties...</span>
            </div>
          </div>
        ) : featuredProperties.length > 0 ? (
          <div className="row g-4">
            {featuredProperties.map((prop) => (
              <div key={prop._id} className="col-md-6 col-lg-4">
                <PropertyCard property={prop} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5 bg-white rounded-4 border">
            <Building size={48} className="text-muted mb-3" />
            <h5>No properties found</h5>
            <p className="text-muted">Properties listed by owners will appear here automatically.</p>
          </div>
        )}
      </section>

      {/* Why Choose RentHub Section */}
      <section className="bg-light py-5 border-top border-bottom">
        <div className="container py-4">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <span className="text-primary fw-bold text-uppercase fs-7">End-To-End Platform</span>
            <h2 className="fw-extrabold text-dark">Why Choose RentHub?</h2>
            <p className="text-muted">Built with security, role-based workflows, and user convenience at the core.</p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="stat-card h-100">
                <div className="stat-icon bg-primary-subtle text-primary mb-3">
                  <ShieldCheck size={26} />
                </div>
                <h5 className="fw-bold text-dark">Admin Moderation</h5>
                <p className="text-muted fs-7 mb-0">
                  Every property listing undergoes verification by platform administrators to ensure accurate detail and prevent scams.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="stat-card h-100">
                <div className="stat-icon bg-info-subtle text-info mb-3">
                  <Zap size={26} />
                </div>
                <h5 className="fw-bold text-dark">Direct Booking Requests</h5>
                <p className="text-muted fs-7 mb-0">
                  Tenants can apply for rentals with transparent dates, total rental calculation, and direct landlord communication.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="stat-card h-100">
                <div className="stat-icon bg-success-subtle text-success mb-3">
                  <Sparkles size={26} />
                </div>
                <h5 className="fw-bold text-dark">Owner & Tenant Dashboards</h5>
                <p className="text-muted fs-7 mb-0">
                  Dedicated role-based dashboards to track active leases, manage listing statuses, and review tenant applications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Landlord CTA Banner */}
      <section className="container py-5">
        <div className="p-5 rounded-4 bg-dark text-white position-relative overflow-hidden shadow-lg" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)' }}>
          <div className="row align-items-center">
            <div className="col-lg-8">
              <h2 className="fw-extrabold mb-3">Are You a Property Owner?</h2>
              <p className="text-slate-300 fs-5 mb-4">
                List your house or apartment today and start receiving rental requests from verified tenants instantly.
              </p>
              <Link to="/add-property" className="btn btn-primary-gradient btn-lg px-4">
                Post a Property Listing Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
