import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Property from '../models/Property.js';
import Booking from '../models/Booking.js';
import connectDB from '../config/db.js';

import Bill from '../models/Bill.js';

dotenv.config();

export const seedDatabase = async (force = false) => {
  try {
    const userCount = await User.countDocuments();
    if (userCount > 0 && !force) {
      console.log('Database already populated, skipping seed.');
      return;
    }

    console.log('Seeding initial data...');

    // Clear existing
    await User.deleteMany();
    await Property.deleteMany();
    await Booking.deleteMany();
    await Bill.deleteMany();

    // Create Users
    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@houserent.com',
      password: 'admin123',
      role: 'admin',
      phone: '+1 555-0100',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    });

    const owner = await User.create({
      name: 'Sarah Jenkins',
      email: 'owner@houserent.com',
      password: 'owner123',
      role: 'owner',
      phone: '+1 555-0199',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    });

    const tenant = await User.create({
      name: 'Alex Johnson',
      email: 'tenant@houserent.com',
      password: 'tenant123',
      role: 'tenant',
      phone: '+1 555-0177',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
    });

    // Create Properties
    const property1 = await Property.create({
      title: 'Luxury Skyline Apartment with Balcony View',
      description: 'Spacious high-rise apartment located in the heart of downtown. Features modern kitchen appliances, floor-to-ceiling windows, 24/7 concierge service, and private underground parking.',
      location: {
        city: 'New York',
        area: 'Manhattan Downtown',
        address: '450 Fifth Avenue, Suite 12B',
      },
      price: 3200,
      type: 'Apartment',
      bedrooms: 2,
      bathrooms: 2,
      areaSqFt: 1100,
      amenities: ['WiFi', 'Air Conditioning', 'Gym', 'Parking', 'Swimming Pool', 'Security'],
      images: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      ],
      owner: owner._id,
      status: 'approved',
      isAvailable: true,
    });

    const property2 = await Property.create({
      title: 'Cozy Sunlit Garden Villa',
      description: 'Charming 3-bedroom villa with a private landscaped garden, patio barbecue area, and newly renovated marble bathrooms. Ideal for family living.',
      location: {
        city: 'Los Angeles',
        area: 'Santa Monica',
        address: '128 Ocean Breeze Lane',
      },
      price: 4500,
      type: 'Villa',
      bedrooms: 3,
      bathrooms: 3,
      areaSqFt: 2200,
      amenities: ['Garden', 'Pet Friendly', 'Fireplace', 'Garage', 'WiFi', 'Washer & Dryer'],
      images: [
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
      ],
      owner: owner._id,
      status: 'approved',
      isAvailable: true,
    });

    const property3 = await Property.create({
      title: 'Modern Minimalist Studio Loft',
      description: 'Compact yet stylish studio flat with high ceilings, exposed brick walls, smart home automation, and close proximity to subway stations.',
      location: {
        city: 'Chicago',
        area: 'West Loop',
        address: '742 N Fulton Market',
      },
      price: 1850,
      type: 'Studio',
      bedrooms: 1,
      bathrooms: 1,
      areaSqFt: 650,
      amenities: ['High Speed Internet', 'Elevator', 'Dishwasher', 'Balcony'],
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
      ],
      owner: owner._id,
      status: 'approved',
      isAvailable: true,
    });

    // Create Initial Booking
    const booking = await Booking.create({
      property: property1._id,
      tenant: tenant._id,
      owner: owner._id,
      startDate: new Date('2026-09-01'),
      endDate: new Date('2027-08-31'),
      totalAmount: 3200,
      status: 'confirmed',
      message: 'Looking forward to moving in soon! Please confirm key pickup time.',
    });

    // Create Initial Sample Bills
    await Bill.create({
      invoiceNumber: 'INV-2026-0001',
      tenant: tenant._id,
      owner: owner._id,
      property: property1._id,
      booking: booking._id,
      billingMonth: 'August 2026',
      rentAmount: 3200,
      utilityCharges: 150,
      maintenanceFee: 100,
      taxAmount: 50,
      totalAmount: 3500,
      dueDate: new Date('2026-08-15'),
      paymentStatus: 'unpaid',
      notes: 'Monthly house rent and maintenance charges for Manhattan Downtown apartment.',
    });

    await Bill.create({
      invoiceNumber: 'INV-2026-0002',
      tenant: tenant._id,
      owner: owner._id,
      property: property1._id,
      booking: booking._id,
      billingMonth: 'July 2026',
      rentAmount: 3200,
      utilityCharges: 130,
      maintenanceFee: 100,
      taxAmount: 50,
      totalAmount: 3480,
      dueDate: new Date('2026-07-15'),
      paidDate: new Date('2026-07-12'),
      paymentStatus: 'paid',
      paymentMethod: 'Credit Card',
      transactionId: 'TXN-98472019',
      notes: 'Monthly rent paid in full. Receipt auto-generated.',
    });

    console.log('Database seeded successfully with default users & properties!');
  } catch (error) {
    console.error('Error seeding data:', error.message);
  }
};

if (process.argv[2] === '-d' || process.argv[2] === 'run') {
  connectDB().then(async () => {
    await seedDatabase(true);
    process.exit();
  });
}
