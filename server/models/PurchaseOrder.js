import mongoose from 'mongoose';

const purchaseOrderSchema = new mongoose.Schema(
  {
    poNumber: {
      type: String,
      unique: true,
      default: () => `PO-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    },
    vendorName: {
      type: String,
      required: true,
    },
    vendorContact: String,
    items: [
      {
        itemName: String,
        quantity: Number,
        unitPrice: Number,
        totalPrice: Number,
      },
    ],
    totalCost: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['Draft', 'Ordered', 'Received', 'Cancelled'],
      default: 'Ordered',
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Paid', 'Partial'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

export const PurchaseOrder = mongoose.model('PurchaseOrder', purchaseOrderSchema);
