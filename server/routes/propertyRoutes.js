import express from 'express';
import {
  getProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  getMyListings,
  updatePropertyStatus,
} from '../controllers/propertyController.js';
import { protect, authorize } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.get('/', getProperties);
router.get('/owner/my-listings', protect, authorize('owner', 'admin'), getMyListings);
router.get('/:id', getPropertyById);
router.post('/', protect, authorize('owner', 'admin'), upload.array('images', 10), createProperty);
router.put('/:id', protect, authorize('owner', 'admin'), updateProperty);
router.put('/:id/status', protect, authorize('owner'), updatePropertyStatus);
router.delete('/:id', protect, authorize('owner', 'admin'), deleteProperty);

export default router;
