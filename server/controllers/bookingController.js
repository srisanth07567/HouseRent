import Booking from '../models/Booking.js';
import Property from '../models/Property.js';

// @desc    Create a new booking request
// @route   POST /api/bookings
// @access  Private (Tenant)
export const createBooking = async (req, res) => {
  try {
    const { propertyId, startDate, endDate, totalAmount, message } = req.body;

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (!property.isAvailable) {
      return res.status(400).json({ message: 'Property is currently unavailable for rent' });
    }

    const booking = new Booking({
      property: propertyId,
      tenant: req.user._id,
      owner: property.owner,
      startDate,
      endDate,
      totalAmount,
      message: message || '',
      status: 'pending',
    });

    const createdBooking = await booking.save();
    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get tenant's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private (Tenant)
export const getTenantBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ tenant: req.user._id })
      .populate('property')
      .populate('owner', 'name email phone avatar')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get incoming bookings for owner's properties
// @route   GET /api/bookings/owner-requests
// @access  Private (Owner/Admin)
export const getOwnerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ owner: req.user._id })
      .populate('property')
      .populate('tenant', 'name email phone avatar')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update booking status (Confirm / Reject / Cancel)
// @route   PUT /api/bookings/:id/status
// @access  Private (Owner/Admin/Tenant)
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking request not found' });
    }

    // Verify permission: owner, tenant, or admin
    const isOwner = booking.owner.toString() === req.user._id.toString();
    const isTenant = booking.tenant.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isTenant && !isAdmin) {
      return res.status(403).json({ message: 'Not authorized to update this booking' });
    }

    booking.status = status;
    const updatedBooking = await booking.save();

    res.json(updatedBooking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
