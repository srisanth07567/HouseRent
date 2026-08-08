import express from 'express';
import { getMyBills, getBillById, createBill, payBill } from '../controllers/billController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.get('/', getMyBills);
router.get('/:id', getBillById);
router.post('/', authorize('owner', 'admin'), createBill);
router.post('/pay/:id', payBill);

export default router;
