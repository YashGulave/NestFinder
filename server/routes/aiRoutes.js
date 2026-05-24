import express from 'express';
import { propertyChat, generalChat } from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/chat', generalChat);
router.post('/chat/property/:propertyId', propertyChat);

export default router;
