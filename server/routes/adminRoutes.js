import express from 'express';
import {
  getAdminStats,
  getAllUsers,
  getAllPropertiesAdmin,
  updatePropertyApprovalStatus,
  deleteUser,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply protect & admin authorization to all routes in this router
router.use(protect, authorize('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.get('/properties', getAllPropertiesAdmin);
router.put('/properties/:id/approval', updatePropertyApprovalStatus);

export default router;
