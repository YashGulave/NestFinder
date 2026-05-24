import express from 'express';
import { createReview, getOwnerReviews } from '../controllers/reviewController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createReview);
router.get('/owner/:ownerId', getOwnerReviews);

export default router;
