import express from 'express';
import { getInventoryItems, createInventoryItem, updateStock } from '../controllers/inventoryController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getInventoryItems);
router.post('/', protect, createInventoryItem);
router.put('/:id/stock', protect, updateStock);

export default router;
