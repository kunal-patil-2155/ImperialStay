import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema(
  {
    number: {
      type: String,
      required: [true, 'Room number is required'],
      unique: true,
      trim: true,
    },
    floor: {
      type: String,
      required: [true, 'Floor is required'],
      default: '1st Floor',
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Deluxe Suite', 'Executive Ocean Suite', 'Royal Presidential Suite', 'Garden Villa', 'Penthouse Panorama'],
      default: 'Deluxe Suite',
    },
    roomCategoryRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'RoomCategory',
    },
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hotel',
    },
    branch: {
      type: String,
      default: 'Main Resort Wing',
    },
    roomType: {
      type: String,
      default: 'Suite',
    },
    status: {
      type: String,
      enum: [
        'Available',
        'Reserved',
        'Occupied',
        'Dirty',
        'Cleaning',
        'Inspection',
        'Out Of Service',
        'Maintenance',
        'Blocked',
        'VIP Reserved',
      ],
      default: 'Available',
    },
    cleaningStatus: {
      type: String,
      enum: ['Clean', 'Dirty', 'In Progress', 'Inspected'],
      default: 'Clean',
    },
    maintenanceStatus: {
      type: String,
      enum: ['Operational', 'Under Repair', 'Out of Order'],
      default: 'Operational',
    },
    occupancyStatus: {
      type: String,
      enum: ['Vacant', 'Occupied', 'Overdue Check-Out'],
      default: 'Vacant',
    },
    currentGuest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
    },
    currentBooking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
    },
    description: {
      type: String,
      default: 'A masterfully appointed luxury suite featuring high-end mahogany finishings, ocean balcony views, and private butler service.',
    },
    images: [String],
    qrCode: {
      type: String,
      default: '',
    },
    amenities: [String],
    maxOccupancy: {
      adults: { type: Number, default: 2 },
      children: { type: Number, default: 1 },
    },
    specifications: {
      bedType: { type: String, default: 'King Size Feather Bed' },
      viewType: { type: String, default: 'Ocean Horizon View' },
      hasBalcony: { type: Boolean, default: true },
      isSmoking: { type: Boolean, default: false },
      isPetFriendly: { type: Boolean, default: false },
      isWheelchairAccessible: { type: Boolean, default: true },
      areaSqFt: { type: Number, default: 850 },
    },
    pricing: {
      basePrice: { type: Number, required: true, default: 350 },
      weekendPrice: { type: Number, default: 450 },
      holidayPrice: { type: Number, default: 550 },
      festivalPrice: { type: Number, default: 650 },
      seasonalPrice: { type: Number, default: 400 },
      corporateRate: { type: Number, default: 300 },
      vipRate: { type: Number, default: 280 },
    },
    cleaningHistory: [
      {
        cleanedBy: String,
        inspectedBy: String,
        cleanedAt: { type: Date, default: Date.now },
        notes: String,
      },
    ],
    maintenanceHistory: [
      {
        ticketRef: String,
        issue: String,
        repairedBy: String,
        cost: Number,
        repairedAt: { type: Date, default: Date.now },
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

// Mongoose Model Export
export const Room = mongoose.model('Room', roomSchema);

