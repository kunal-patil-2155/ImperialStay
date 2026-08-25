import mongoose from 'mongoose';

const laundrySchema = new mongoose.Schema(
  {
    batchNumber: {
      type: String,
      unique: true,
      default: () => `LND-${Math.floor(100 + Math.random() * 900)}`,
    },
    roomNumber: {
      type: String,
      required: true,
    },
    guestName: String,
    items: String,
    serviceType: {
      type: String,
      enum: ['Express Dry Clean', 'Steam Iron', 'Wash & Fold'],
      default: 'Express Dry Clean',
    },
    charges: {
      type: Number,
      default: 50,
    },
    status: {
      type: String,
      enum: ['Pickup', 'In Process', 'Delivered'],
      default: 'In Process',
    },
  },
  { timestamps: true }
);

export const LaundryOrder = mongoose.model('LaundryOrder', laundrySchema);
