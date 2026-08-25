import express from 'express';
import { getPurchaseOrders, createPurchaseOrder } from '../controllers/purchaseController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getPurchaseOrders);
router.post('/', protect, createPurchaseOrder);

export default router;
