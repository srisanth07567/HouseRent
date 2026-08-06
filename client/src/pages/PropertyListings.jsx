import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import PropertyCard from '../components/PropertyCard';
import PropertyFilter from '../components/PropertyFilter';
import { Building2, Frown } from 'lucide-react';

const PropertyListings = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    location: searchParams.get('location') || '',
    type: searchParams.get('type') || 'All',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: searchParams.get('bedrooms') || 'All',
  });

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.location) queryParams.append('location', filters.location);
      if (filters.type && filters.type !== 'All') queryParams.append('type', filters.type);
      if (filters.minPrice) queryParams.append('minPrice', filters.minPrice);
      if (filters.maxPrice) queryParams.append('maxPrice', filters.maxPrice);
      if (filters.bedrooms && filters.bedrooms !== 'All') queryParams.append('bedrooms', filters.bedrooms);

      const { data } = await axiosInstance.get(`/properties?${queryParams.toString()}`);
      setProperties(data);
    } catch (err) {
      console.error('Error fetching property listings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [filters]);

  const handleResetFilters = () => {
    setFilters({
      search: '',
      location: '',
      type: 'All',
      minPrice: '',
      maxPrice: '',
      bedrooms: 'All',
    });
  };

  return (
    <div className="py-4 bg-light flex-grow-1">
      <div className="container">
        {/* Page Header */}
        <div className="mb-4">
          <h2 className="fw-extrabold text-dark mb-1 d-flex align-items-center gap-2">
            <Building2 className="text-primary" /> Rental Properties
          </h2>
          <p className="text-muted">Explore available homes, apartments, and villas for rent.</p>
        </div>

        <div className="row g-4">
          {/* Filters Sidebar */}
          <div className="col-lg-3">
            <PropertyFilter filters={filters} setFilters={setFilters} onReset={handleResetFilters} />
          </div>

          {/* Listings Content */}
          <div className="col-lg-9">
            <div className="d-flex align-items-center justify-content-between mb-3 bg-white p-3 rounded-3 border">
              <span className="fw-semibold text-dark">
                Showing <strong className="text-primary">{properties.length}</strong> available properties
              </span>
            </div>

            {loading ? (
              <div className="d-flex justify-content-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : properties.length > 0 ? (
              <div className="row g-4">
                {properties.map((prop) => (
                  <div key={prop._id} className="col-md-6 col-xl-4">
                    <PropertyCard property={prop} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5 bg-white rounded-4 border p-4">
                <Frown size={48} className="text-muted mb-3" />
                <h5 className="fw-bold text-dark">No properties match your criteria</h5>
                <p className="text-muted fs-7">Try adjusting your location, price, or property type filters.</p>
                <button className="btn btn-outline-primary btn-sm rounded-pill px-4" onClick={handleResetFilters}>
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListings;
