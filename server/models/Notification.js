import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['booking', 'maintenance', 'payment', 'salary', 'inventory', 'info'],
      default: 'info',
    },
    recipientRole: String,
    read: {
      type: Boolean,
      default: false,
    },
    time: {
      type: String,
      default: 'Just now',
    },
  },
  { timestamps: true }
);

export const Notification = mongoose.model('Notification', notificationSchema);
