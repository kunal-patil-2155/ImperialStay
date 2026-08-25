import mongoose from 'mongoose';

const restaurantOrderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      default: () => `ORD-${Math.floor(100 + Math.random() * 900)}`,
    },
    roomNumber: {
      type: String,
      required: true,
    },
    guestName: String,
    items: String,
    amount: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'In Kitchen', 'Delivered', 'Cancelled'],
      default: 'In Kitchen',
    },
    isBilledToRoom: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export const RestaurantOrder = mongoose.model('RestaurantOrder', restaurantOrderSchema);
