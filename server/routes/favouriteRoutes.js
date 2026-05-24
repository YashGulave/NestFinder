import express from 'express';
import {
  toggleFavourite,
  getFavourites,
  getRecommendations,
} from '../controllers/favouriteController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, getFavourites);
router.post('/:propertyId', protect, toggleFavourite);

export default router;
