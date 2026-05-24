import express from 'express';
import {
  getStats,
  getAllProperties,
  verifyProperty,
  adminDeleteProperty,
  getAllUsers,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/stats', getStats);
router.get('/properties', getAllProperties);
router.get('/users', getAllUsers);
router.put('/properties/:id/verify', verifyProperty);
router.delete('/properties/:id', adminDeleteProperty);

export default router;
