import { PurchaseOrder } from '../models/PurchaseOrder.js';

export const getPurchaseOrders = async (req, res, next) => {
  try {
    const orders = await PurchaseOrder.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, message: 'Purchase orders retrieved', data: orders });
  } catch (error) {
    next(error);
  }
};

export const createPurchaseOrder = async (req, res, next) => {
  try {
    const order = await PurchaseOrder.create(req.body);
    res.status(201).json({ success: true, message: 'Purchase order issued', data: order });
  } catch (error) {
    next(error);
  }
};
