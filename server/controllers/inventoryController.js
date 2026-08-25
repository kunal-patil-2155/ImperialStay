import { InventoryItem } from '../models/InventoryItem.js';

export const getInventoryItems = async (req, res, next) => {
  try {
    const items = await InventoryItem.find().sort({ category: 1, name: 1 });
    res.status(200).json({ success: true, message: 'Inventory items retrieved', data: items });
  } catch (error) {
    next(error);
  }
};

export const createInventoryItem = async (req, res, next) => {
  try {
    const item = await InventoryItem.create(req.body);
    res.status(201).json({ success: true, message: 'Inventory item added', data: item });
  } catch (error) {
    next(error);
  }
};

export const updateStock = async (req, res, next) => {
  try {
    const { quantity, action } = req.body; // action: 'add' or 'reduce'
    const item = await InventoryItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found', data: null });
    }

    if (action === 'reduce') {
      item.quantity = Math.max(0, item.quantity - Number(quantity));
    } else {
      item.quantity += Number(quantity);
    }

    if (item.quantity <= item.minReorderLevel) {
      item.status = 'Low Stock';
    } else {
      item.status = 'In Stock';
    }

    await item.save();
    res.status(200).json({ success: true, message: 'Stock updated', data: item });
  } catch (error) {
    next(error);
  }
};
