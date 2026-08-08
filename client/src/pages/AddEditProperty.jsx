import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosInstance from '../api/axiosInstance';
import { AuthContext } from '../context/AuthContext';
import { PlusCircle, Building, MapPin, DollarSign, Image, Check, AlertCircle, ArrowLeft } from 'lucide-react';

const AddEditProperty = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    city: '',
    area: '',
    address: '',
    price: '',
    type: 'Apartment',
    bedrooms: 1,
    bathrooms: 1,
    areaSqFt: 600,
    amenities: 'WiFi, Parking, Air Conditioning',
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (isEdit) {
      const fetchProperty = async () => {
        try {
          const { data } = await axiosInstance.get(`/properties/${id}`);
          setFormData({
            title: data.title,
            description: data.description,
            city: data.location?.city || '',
            area: data.location?.area || '',
            address: data.location?.address || '',
            price: data.price,
            type: data.type,
            bedrooms: data.bedrooms,
            bathrooms: data.bathrooms,
            areaSqFt: data.areaSqFt,
            amenities: data.amenities?.join(', ') || '',
            imageUrl: data.images && data.images.length > 0 ? data.images.join(', ') : '',
          });
        } catch (err) {
          setError('Failed to load property details.');
        }
      };
      fetchProperty();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const defaultFallback = 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';
    const parsedImages = formData.imageUrl
      ? formData.imageUrl.split(',').map((url) => url.trim()).filter(Boolean)
      : [defaultFallback];

    const payload = {
      title: formData.title,
      description: formData.description,
      location: {
        city: formData.city,
        area: formData.area,
        address: formData.address,
      },
      price: Number(formData.price),
      type: formData.type,
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      areaSqFt: Number(formData.areaSqFt),
      amenities: formData.amenities.split(',').map((item) => item.trim()).filter(Boolean),
      images: parsedImages.length > 0 ? parsedImages : [defaultFallback],
    };

    try {
      if (isEdit) {
        await axiosInstance.put(`/properties/${id}`, payload);
        setSuccess('Property listing updated successfully!');
      } else {
        await axiosInstance.post('/properties', payload);
        setSuccess('Property listing created successfully!');
      }

      setTimeout(() => {
        if (user.role === 'admin') {
          navigate('/admin-dashboard');
        } else {
          navigate('/owner-dashboard');
        }
      }, 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving property listing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-5 bg-light flex-grow-1">
      <div className="container max-w-3xl">
        <button className="btn btn-link text-muted text-decoration-none p-0 mb-3 d-inline-flex align-items-center gap-1" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Back
        </button>

        <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5">
          <div className="d-flex align-items-center gap-3 mb-4 border-bottom pb-3">
            <div className="bg-primary-subtle text-primary p-3 rounded-3">
              <PlusCircle size={28} />
            </div>
            <div>
              <h3 className="fw-extrabold text-dark mb-1">{isEdit ? 'Edit Property Listing' : 'Post New House Rental Listing'}</h3>
              <p className="text-muted mb-0 fs-7">Fill in the property information for tenant discovery.</p>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 fs-7">
              <AlertCircle size={16} /> {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success d-flex align-items-center gap-2 fs-7">
              <Check size={16} /> {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Property Title</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Modern Sunset Boulevard Apartment"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-4">
                <label className="form-label fw-semibold text-dark">Property Type</label>
                <select className="form-select" name="type" value={formData.type} onChange={handleChange} required>
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="House">House</option>
                  <option value="Studio">Studio</option>
                  <option value="Room">Room</option>
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold text-dark">Monthly Rent ($)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="2500"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold text-dark">Area (Sq Ft)</label>
                <input
                  type="number"
                  className="form-control"
                  name="areaSqFt"
                  value={formData.areaSqFt}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Location fields */}
            <div className="card bg-light border-0 p-3 mb-3 rounded-3">
              <h6 className="fw-bold mb-3 d-flex align-items-center gap-2 text-dark">
                <MapPin size={18} className="text-primary" /> Location Details
              </h6>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fs-7 text-muted fw-semibold">City</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="New York"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label fs-7 text-muted fw-semibold">Area / Neighborhood</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Manhattan"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="form-label fs-7 text-muted fw-semibold">Full Address</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="123 Fifth Avenue, Apt 4B"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold text-dark">Bedrooms</label>
                <input
                  type="number"
                  className="form-control"
                  name="bedrooms"
                  min="1"
                  value={formData.bedrooms}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold text-dark">Bathrooms</label>
                <input
                  type="number"
                  className="form-control"
                  name="bathrooms"
                  min="1"
                  value={formData.bathrooms}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Amenities (Comma Separated)</label>
              <input
                type="text"
                className="form-control"
                placeholder="WiFi, Parking, Swimming Pool, Gym, Air Conditioning"
                name="amenities"
                value={formData.amenities}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">Image URLs (comma separated for gallery)</label>
              <input
                type="text"
                className="form-control"
                placeholder="https://images.unsplash.com/photo-1..., https://images.unsplash.com/photo-2..."
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                required
              />
              <small className="text-muted fs-7">Provide high-resolution image links. Separate multiple URLs with commas.</small>
              
              {formData.imageUrl && (
                <div className="mt-2 d-flex gap-2 flex-wrap">
                  {formData.imageUrl.split(',').map((url, idx) => {
                    const cleanUrl = url.trim();
                    if (!cleanUrl) return null;
                    return (
                      <div key={idx} className="rounded-2 overflow-hidden border" style={{ width: '80px', height: '60px' }}>
                        <img
                          src={cleanUrl}
                          alt="Preview"
                          className="w-100 h-100"
                          style={{ objectFit: 'cover' }}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark">Property Description</label>
              <textarea
                rows="4"
                className="form-control"
                placeholder="Provide a detailed description of the property layout, nearby transportation, amenities, and rental conditions..."
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary-gradient btn-lg w-100 fw-bold">
              {loading ? (
                <div className="spinner-border spinner-border-sm text-white" role="status"></div>
              ) : isEdit ? (
                'Save Changes'
              ) : (
                'Publish Property Listing'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddEditProperty;
