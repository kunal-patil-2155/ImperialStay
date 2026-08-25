import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['Amenities', 'Linens', 'Food & Beverage', 'Cleaning Supplies', 'Maintenance Parts', 'Furniture', 'Electronics'],
      default: 'Amenities',
    },
    quantity: {
      type: Number,
      required: true,
      default: 100,
    },
    unit: {
      type: String,
      default: 'Pcs',
    },
    minReorderLevel: {
      type: Number,
      default: 20,
    },
    unitPrice: {
      type: Number,
      required: true,
      default: 10,
    },
    supplierName: String,
    status: {
      type: String,
      enum: ['In Stock', 'Low Stock', 'Out of Stock'],
      default: 'In Stock',
    },
  },
  { timestamps: true }
);

export const InventoryItem = mongoose.model('InventoryItem', inventorySchema);
