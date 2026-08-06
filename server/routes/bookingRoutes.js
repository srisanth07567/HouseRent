import express from 'express';
import {
  createBooking,
  getTenantBookings,
  getOwnerBookings,
  updateBookingStatus,
} from '../controllers/bookingController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, authorize('tenant'), createBooking);
router.get('/my-bookings', protect, authorize('tenant'), getTenantBookings);
router.get('/owner-requests', protect, authorize('owner', 'admin'), getOwnerBookings);
router.put('/:id/status', protect, updateBookingStatus);

export default router;
