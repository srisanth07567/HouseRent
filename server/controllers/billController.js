import Bill from '../models/Bill.js';
import Property from '../models/Property.js';
import Booking from '../models/Booking.js';

// @desc    Get user bills (as tenant or owner or admin)
// @route   GET /api/billing
// @access  Private
export const getMyBills = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'tenant') {
      query = { tenant: req.user._id };
    } else if (req.user.role === 'owner') {
      query = { owner: req.user._id };
    }
    // Admin gets all bills

    const bills = await Bill.find(query)
      .populate('tenant', 'name email phone avatar')
      .populate('owner', 'name email phone avatar')
      .populate('property', 'title location type images price')
      .sort({ createdAt: -1 });

    res.json(bills);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Get bill details by ID
// @route   GET /api/billing/:id
// @access  Private
export const getBillById = async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate('tenant', 'name email phone avatar')
      .populate('owner', 'name email phone avatar')
      .populate('property', 'title location type images price address');

    if (!bill) {
      return res.status(404).json({ message: 'Bill invoice not found' });
    }

    // Check authorization
    if (
      req.user.role !== 'admin' &&
      bill.tenant._id.toString() !== req.user._id.toString() &&
      bill.owner._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Not authorized to view this bill' });
    }

    res.json(bill);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Create/Issue new bill invoice
// @route   POST /api/billing
// @access  Private (Owner/Admin)
export const createBill = async (req, res) => {
  try {
    const { tenantId, propertyId, billingMonth, rentAmount, utilityCharges, maintenanceFee, taxAmount, dueDate, notes } = req.body;

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    const rent = Number(rentAmount) || property.price;
    const utils = Number(utilityCharges) || 0;
    const maint = Number(maintenanceFee) || 0;
    const tax = Number(taxAmount) || 0;
    const total = rent + utils + maint + tax;

    const count = await Bill.countDocuments();
    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(count + 101).padStart(4, '0')}`;

    const bill = await Bill.create({
      invoiceNumber,
      tenant: tenantId,
      owner: req.user._id,
      property: propertyId,
      billingMonth: billingMonth || `${new Date().toLocaleString('default', { month: 'long' })} ${new Date().getFullYear()}`,
      rentAmount: rent,
      utilityCharges: utils,
      maintenanceFee: maint,
      taxAmount: tax,
      totalAmount: total,
      dueDate: dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      notes: notes || 'Monthly house rent and maintenance invoice.',
    });

    const populatedBill = await Bill.findById(bill._id)
      .populate('tenant', 'name email phone')
      .populate('owner', 'name email phone')
      .populate('property', 'title location');

    res.status(201).json(populatedBill);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Pay bill invoice
// @route   POST /api/billing/pay/:id
// @access  Private (Tenant/Admin)
export const payBill = async (req, res) => {
  try {
    const { paymentMethod, transactionId } = req.body;

    const bill = await Bill.findById(req.params.id);
    if (!bill) {
      return res.status(404).json({ message: 'Bill invoice not found' });
    }

    if (bill.paymentStatus === 'paid') {
      return res.status(400).json({ message: 'This bill has already been paid' });
    }

    bill.paymentStatus = 'paid';
    bill.paidDate = new Date();
    bill.paymentMethod = paymentMethod || 'Credit Card';
    bill.transactionId = transactionId || `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`;

    await bill.save();

    const updatedBill = await Bill.findById(bill._id)
      .populate('tenant', 'name email phone avatar')
      .populate('owner', 'name email phone avatar')
      .populate('property', 'title location type images price');

    res.json(updatedBill);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};
