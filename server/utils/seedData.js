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
    const propertyCount = await Property.countDocuments();
    if (propertyCount >= 10 && !force) {
      console.log('Database already has 10+ properties, skipping seed.');
      return;
    }

    console.log('Seeding database with 10 properties...');

    // Clear existing if re-seeding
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

    // Create 10 Properties
    const propertiesData = [
      {
        title: 'Luxury Skyline Apartment with Balcony View',
        description: 'Spacious high-rise apartment located in the heart of downtown. Features modern kitchen appliances, floor-to-ceiling windows, 24/7 concierge service, and private underground parking.',
        location: { city: 'New York', area: 'Manhattan Downtown', address: '450 Fifth Avenue, Suite 12B' },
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
      },
      {
        title: 'Cozy Sunlit Garden Villa',
        description: 'Charming 3-bedroom villa with a private landscaped garden, patio barbecue area, and newly renovated marble bathrooms. Ideal for family living.',
        location: { city: 'Los Angeles', area: 'Santa Monica', address: '128 Ocean Breeze Lane' },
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
      },
      {
        title: 'Modern Minimalist Studio Loft',
        description: 'Compact yet stylish studio flat with high ceilings, exposed brick walls, smart home automation, and close proximity to subway stations.',
        location: { city: 'Chicago', area: 'West Loop', address: '742 N Fulton Market' },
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
      },
      {
        title: 'Oceanfront Palm Villa with Infinity Pool',
        description: 'Breathtaking 4-bedroom oceanfront estate featuring private beach access, a heated infinity pool, expansive sun deck, and gourmet chef kitchen.',
        location: { city: 'Miami', area: 'South Beach', address: '304 Ocean Drive' },
        price: 6800,
        type: 'Villa',
        bedrooms: 4,
        bathrooms: 5,
        areaSqFt: 3400,
        amenities: ['Private Pool', 'Ocean View', 'Beach Access', 'Gym', 'Barbecue', 'Security System'],
        images: [
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        ],
        owner: owner._id,
        status: 'approved',
        isAvailable: true,
      },
      {
        title: 'Serene Mountain View Alpine Chalet',
        description: 'Rustic luxury mountain chalet with panoramic snow peak views, stone fireplace, cedar sauna, heated driveway, and ski-in/ski-out convenience.',
        location: { city: 'Aspen', area: 'Mountain Village', address: '88 Timberline Way' },
        price: 5200,
        type: 'Villa',
        bedrooms: 4,
        bathrooms: 4,
        areaSqFt: 2800,
        amenities: ['Fireplace', 'Sauna', 'Mountain View', 'Jacuzzi', 'Ski Storage', 'Garage'],
        images: [
          'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80',
        ],
        owner: owner._id,
        status: 'approved',
        isAvailable: true,
      },
      {
        title: 'Elegant Historic Beacon Hill Townhouse',
        description: 'Classic Victorian brick townhouse featuring restored hardwood floors, crown moldings, private rooftop deck, and updated modern kitchen.',
        location: { city: 'Boston', area: 'Beacon Hill', address: '24 Chestnut Street' },
        price: 3900,
        type: 'House',
        bedrooms: 3,
        bathrooms: 3,
        areaSqFt: 1850,
        amenities: ['Roof Deck', 'Hardwood Floors', 'Fireplace', 'Central Heating', 'Washer & Dryer'],
        images: [
          'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80',
        ],
        owner: owner._id,
        status: 'approved',
        isAvailable: true,
      },
      {
        title: 'Urban Penthouse with Private Terrace',
        description: 'Top-floor penthouse boasting 360-degree city views, private outdoor lounge with fire pit, floor-to-ceiling glass walls, and smart home audio.',
        location: { city: 'San Francisco', area: 'SoMa', address: '888 Howard Street' },
        price: 5500,
        type: 'Apartment',
        bedrooms: 3,
        bathrooms: 3,
        areaSqFt: 2100,
        amenities: ['Terrace', 'City View', 'EV Charger', 'Smart Home', '24/7 Doorman', 'Gym'],
        images: [
          'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
        ],
        owner: owner._id,
        status: 'approved',
        isAvailable: true,
      },
      {
        title: 'Charming Lakefront Cottage with Boat Dock',
        description: 'Peaceful waterfront home with private wooden boat dock, large wraparound deck, outdoor fire pit, and serene lake sunrise views.',
        location: { city: 'Seattle', area: 'Lake Union', address: '1410 Westlake Ave N' },
        price: 2950,
        type: 'House',
        bedrooms: 2,
        bathrooms: 2,
        areaSqFt: 1250,
        amenities: ['Waterfront', 'Boat Dock', 'Deck', 'Pet Friendly', 'Kayak Storage', 'WiFi'],
        images: [
          'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80',
        ],
        owner: owner._id,
        status: 'approved',
        isAvailable: true,
      },
      {
        title: 'Contemporary Glass Hillside Villa',
        description: 'Architect-designed modern residence with floor-to-ceiling glass, infinity edge spa pool, solar power system, and private hillside grounds.',
        location: { city: 'Austin', area: 'Hill Country', address: '502 Skyline Ridge' },
        price: 4100,
        type: 'Villa',
        bedrooms: 3,
        bathrooms: 4,
        areaSqFt: 2400,
        amenities: ['Infinity Spa Pool', 'Solar Powered', 'Hill View', 'Double Garage', 'Wine Cellar'],
        images: [
          'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
        ],
        owner: owner._id,
        status: 'approved',
        isAvailable: true,
      },
      {
        title: 'Rustic Chic Suburban Ranch House',
        description: 'Spacious single-story ranch home featuring open concept living area, renovated granite island kitchen, fenced backyard, and cozy porch.',
        location: { city: 'Nashville', area: 'Green Hills', address: '320 Hillsboro Pike' },
        price: 2700,
        type: 'House',
        bedrooms: 3,
        bathrooms: 2,
        areaSqFt: 1600,
        amenities: ['Fenced Yard', 'Porch', 'Granite Countertops', 'Air Conditioning', 'Garage'],
        images: [
          'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=800&q=80',
        ],
        owner: owner._id,
        status: 'approved',
        isAvailable: true,
      },
    ];

    const createdProperties = await Property.insertMany(propertiesData);

    // Create Initial Booking
    const booking = await Booking.create({
      property: createdProperties[0]._id,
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
      property: createdProperties[0]._id,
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
      property: createdProperties[0]._id,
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

    console.log('Database successfully seeded with 10 properties!');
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
