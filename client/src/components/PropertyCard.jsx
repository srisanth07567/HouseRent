import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Maximize2, ArrowRight } from 'lucide-react';

const PropertyCard = ({ property }) => {
  const { _id, title, location, price, type, bedrooms, bathrooms, areaSqFt, images, owner } = property;

  const defaultImage = 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';
  const displayImage = (images && images.length > 0 && images[0]) ? images[0] : defaultImage;

  return (
    <div className="property-card">
      <div className="property-img-container">
        <img
          src={displayImage}
          alt={title}
          className="property-img"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = defaultImage;
          }}
        />
        <span className="type-badge">{type}</span>
        <span className="price-tag">${price.toLocaleString()} <small className="fw-normal fs-7">/mo</small></span>
      </div>

      <div className="p-4 d-flex flex-column flex-grow-1">
        <div className="d-flex align-items-center gap-1 text-muted fs-7 mb-2">
          <MapPin size={15} className="text-primary" />
          <span className="text-truncate">{location?.area}, {location?.city}</span>
        </div>

        <h5 className="fw-bold mb-3 text-dark text-truncate-2" style={{ minHeight: '48px', lineHeight: '1.4' }}>
          {title}
        </h5>

        <div className="d-flex align-items-center justify-content-between py-2 px-3 bg-light rounded-3 mb-3 text-secondary fs-7">
          <span className="d-flex align-items-center gap-1">
            <Bed size={16} className="text-dark" /> <strong className="text-dark">{bedrooms}</strong> Beds
          </span>
          <span className="d-flex align-items-center gap-1">
            <Bath size={16} className="text-dark" /> <strong className="text-dark">{bathrooms}</strong> Baths
          </span>
          <span className="d-flex align-items-center gap-1">
            <Maximize2 size={16} className="text-dark" /> <strong className="text-dark">{areaSqFt}</strong> sqft
          </span>
        </div>

        {owner && (
          <div className="d-flex align-items-center gap-2 mb-3 mt-auto">
            <img
              src={owner.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
              alt={owner.name}
              className="rounded-circle"
              style={{ width: '28px', height: '28px', objectFit: 'cover' }}
            />
            <small className="text-muted text-truncate">Listed by {owner.name}</small>
          </div>
        )}

        <Link to={`/properties/${_id}`} className="btn btn-outline-primary w-100 rounded-3 d-flex align-items-center justify-content-center gap-2 fw-semibold">
          View Property <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
