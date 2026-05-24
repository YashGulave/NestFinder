import express from 'express';
import { generateAgreement } from '../controllers/pdfController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/agreement/:bookingId', protect, generateAgreement);

export default router;
