import mongoose from 'mongoose';

const parkingSchema = new mongoose.Schema(
  {
    slotNumber: {
      type: String,
      required: true,
      unique: true,
    },
    vehicleNumber: String,
    guestName: String,
    roomNumber: String,
    valetAssigned: String,
    status: {
      type: String,
      enum: ['Available', 'Occupied', 'Reserved'],
      default: 'Available',
    },
  },
  { timestamps: true }
);

export const ParkingSlot = mongoose.model('ParkingSlot', parkingSchema);
