import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    bookingNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    confirmationNumber: {
      type: String,
      unique: true,
      default: () => `CONF-2026-${Math.floor(10000 + Math.random() * 90000)}`,
    },
    reservationSource: {
      type: String,
      enum: ['Walk-in', 'Website', 'Phone', 'Travel Agency', 'Corporate', 'Booking.com', 'Expedia', 'Agoda', 'Airbnb'],
      default: 'Walk-in',
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
    },
    customerEmail: {
      type: String,
      required: [true, 'Customer email is required'],
    },
    customerPhone: {
      type: String,
      required: [true, 'Customer phone is required'],
    },
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
    },
    roomNumber: {
      type: String,
      required: [true, 'Room number allocation is required'],
    },
    roomCategory: {
      type: String,
      default: 'Executive Ocean Suite',
    },
    occupants: {
      adults: { type: Number, default: 2 },
      children: { type: Number, default: 0 },
      infants: { type: Number, default: 0 },
    },
    checkIn: {
      type: Date,
      required: [true, 'Check-in date is required'],
    },
    checkOut: {
      type: Date,
      required: [true, 'Check-out date is required'],
    },
    arrivalTime: {
      type: String,
      default: '14:00',
    },
    departureTime: {
      type: String,
      default: '11:00',
    },
    nights: {
      type: Number,
      required: true,
      default: 1,
    },
    bookingStatus: {
      type: String,
      enum: [
        'Reserved',
        'Confirmed',
        'Checked-In',
        'Checked-Out',
        'Cancelled',
        'No Show',
        'Waiting',
        'Pending Payment',
        'VIP',
        'Group Booking',
        'Corporate Booking',
      ],
      default: 'Confirmed',
    },
    extraServices: {
      airportPickup: { type: Boolean, default: false },
      breakfastIncluded: { type: Boolean, default: true },
      extraBedCount: { type: Number, default: 0 },
      lateCheckOut: { type: Boolean, default: false },
      earlyCheckIn: { type: Boolean, default: false },
    },
    folioCharges: {
      roomCharges: { type: Number, default: 0 },
      miniBarCharges: { type: Number, default: 0 },
      restaurantCharges: { type: Number, default: 0 },
      laundryCharges: { type: Number, default: 0 },
      spaCharges: { type: Number, default: 0 },
      damageCharges: { type: Number, default: 0 },
      parkingCharges: { type: Number, default: 0 },
      lateCheckoutCharges: { type: Number, default: 0 },
    },
    pricing: {
      subtotal: { type: Number, required: true },
      discount: { type: Number, default: 0 },
      couponCode: { type: String, default: '' },
      gstTax: { type: Number, default: 0 },
      luxuryTax: { type: Number, default: 0 },
      serviceCharge: { type: Number, default: 0 },
      totalAmount: { type: Number, required: true },
      advancePaid: { type: Number, default: 0 },
      remainingAmount: { type: Number, default: 0 },
    },
    paymentStatus: {
      type: String,
      enum: ['Paid', 'Pending', 'Partial', 'Refunded', 'Deposit Paid'],
      default: 'Paid',
    },
    paymentMethod: {
      type: String,
      default: 'Credit Card',
    },
    specialRequests: {
      type: String,
      default: '',
    },
    checkInDetails: {
      idVerified: { type: Boolean, default: true },
      idType: { type: String, default: 'Passport' },
      idNumber: { type: String, default: 'GB-998822' },
      signatureUrl: { type: String, default: '' },
      keyCardIssued: { type: Boolean, default: true },
    },
    invoiceRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Invoice',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export const Booking = mongoose.model('Booking', bookingSchema);

