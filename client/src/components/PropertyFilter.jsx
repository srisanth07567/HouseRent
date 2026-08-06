import React from 'react';
import { Search, MapPin, DollarSign, Home, SlidersHorizontal, RotateCcw } from 'lucide-react';

const PropertyFilter = ({ filters, setFilters, onReset }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="filter-card mb-4">
      <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
        <h5 className="fw-bold mb-0 d-flex align-items-center gap-2 text-dark">
          <SlidersHorizontal size={18} className="text-primary" /> Filter Properties
        </h5>
        <button className="btn btn-sm btn-link text-decoration-none text-muted p-0 d-flex align-items-center gap-1" onClick={onReset}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold fs-7 text-muted">Keyword Search</label>
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <Search size={16} className="text-muted" />
          </span>
          <input
            type="text"
            className="form-control bg-light border-start-0 ps-0"
            placeholder="Search title, description..."
            name="search"
            value={filters.search || ''}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold fs-7 text-muted">Location / City</label>
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <MapPin size={16} className="text-muted" />
          </span>
          <input
            type="text"
            className="form-control bg-light border-start-0 ps-0"
            placeholder="e.g. New York, Chicago"
            name="location"
            value={filters.location || ''}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold fs-7 text-muted">Property Type</label>
        <div className="input-group">
          <span className="input-group-text bg-light border-end-0">
            <Home size={16} className="text-muted" />
          </span>
          <select
            className="form-select bg-light border-start-0 ps-0"
            name="type"
            value={filters.type || 'All'}
            onChange={handleChange}
          >
            <option value="All">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="House">House</option>
            <option value="Studio">Studio</option>
            <option value="Room">Room</option>
          </select>
        </div>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-6">
          <label className="form-label fw-semibold fs-7 text-muted">Min Price ($)</label>
          <input
            type="number"
            className="form-control bg-light"
            placeholder="Min"
            name="minPrice"
            value={filters.minPrice || ''}
            onChange={handleChange}
          />
        </div>
        <div className="col-6">
          <label className="form-label fw-semibold fs-7 text-muted">Max Price ($)</label>
          <input
            type="number"
            className="form-control bg-light"
            placeholder="Max"
            name="maxPrice"
            value={filters.maxPrice || ''}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-semibold fs-7 text-muted">Bedrooms</label>
        <select
          className="form-select bg-light"
          name="bedrooms"
          value={filters.bedrooms || 'All'}
          onChange={handleChange}
        >
          <option value="All">Any Bedrooms</option>
          <option value="1">1+ Bedrooms</option>
          <option value="2">2+ Bedrooms</option>
          <option value="3">3+ Bedrooms</option>
          <option value="4">4+ Bedrooms</option>
        </select>
      </div>
    </div>
  );
};

export default PropertyFilter;
