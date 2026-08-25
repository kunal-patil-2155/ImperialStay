import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    eventRef: {
      type: String,
      unique: true,
      default: () => `EVT-${Math.floor(1000 + Math.random() * 9000)}`,
    },
    venueName: {
      type: String,
      enum: ['Grand Ballroom', 'Royal Pavilion', 'Penthouse Skyline Lounge', 'Spa Wellness Suite'],
      required: true,
    },
    guestName: String,
    guestPhone: String,
    eventDate: Date,
    guestsCount: Number,
    totalPrice: Number,
    status: {
      type: String,
      enum: ['Confirmed', 'Pending', 'Completed', 'Cancelled'],
      default: 'Confirmed',
    },
  },
  { timestamps: true }
);

export const EventBooking = mongoose.model('EventBooking', eventSchema);
