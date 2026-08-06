import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    location: {
      city: { type: String, required: true },
      area: { type: String, required: true },
      address: { type: String, required: true },
    },
    price: {
      type: Number,
      required: [true, 'Please add a monthly rental price'],
    },
    type: {
      type: String,
      enum: ['Apartment', 'House', 'Villa', 'Studio', 'Room'],
      required: true,
    },
    bedrooms: {
      type: Number,
      required: true,
      default: 1,
    },
    bathrooms: {
      type: Number,
      required: true,
      default: 1,
    },
    areaSqFt: {
      type: Number,
      default: 500,
    },
    amenities: {
      type: [String],
      default: ['WiFi', 'Parking'],
    },
    images: {
      type: [String],
      default: [
        'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
      ],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'approved', // Defaults to approved for easy setup, admin can change
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Property = mongoose.model('Property', propertySchema);
export default Property;
