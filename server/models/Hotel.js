import mongoose from 'mongoose';

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Hotel name is required'],
      trim: true,
      default: 'ImperialStay Luxury Resort & Spa',
    },
    brand: {
      type: String,
      trim: true,
      default: 'ImperialStay Hotels & Resorts Group',
    },
    hotelType: {
      type: String,
      default: 'Luxury Resort & Spa',
    },
    starRating: {
      type: String,
      default: '5-Star Luxury Heritage',
    },
    gstNumber: {
      type: String,
      default: '22AAAAA0000A1Z5',
    },
    regNumber: {
      type: String,
      default: 'REG-LUX-2026-9900',
    },
    owner: {
      name: { type: String, default: 'Sir Alexander Montgomery' },
      email: { type: String, default: 'alexander@montgomerygroup.com' },
      phone: { type: String, default: '+1 (310) 999-7700' },
    },
    manager: {
      name: { type: String, default: 'Victoria Vance' },
      email: { type: String, default: 'v.vance@imperialstay.com' },
      phone: { type: String, default: '+1 (310) 999-7701' },
    },
    email: {
      type: String,
      default: 'concierge@imperialstay.com',
    },
    phone: {
      type: String,
      default: '+1 (800) 555-ROYAL',
    },
    emergencyPhone: {
      type: String,
      default: '+1 (310) 999-9999',
    },
    website: {
      type: String,
      default: 'https://www.imperialstay.com',
    },
    socialMedia: {
      instagram: { type: String, default: '@imperialstay.luxury' },
      facebook: { type: String, default: 'facebook.com/imperialstay' },
      linkedin: { type: String, default: 'linkedin.com/company/imperialstay' },
    },
    address: {
      street: { type: String, default: '77 Royal Palms Ocean Drive' },
      city: { type: String, default: 'Beverly Hills' },
      state: { type: String, default: 'California' },
      country: { type: String, default: 'United States' },
      postalCode: { type: String, default: '90210' },
      latitude: { type: Number, default: 34.0736 },
      longitude: { type: Number, default: -118.4004 },
    },
    timezone: {
      type: String,
      default: 'America/Los_Angeles',
    },
    currency: {
      code: { type: String, default: 'USD' },
      symbol: { type: String, default: '$' },
    },
    language: {
      type: String,
      default: 'English (US)',
    },
    logo: {
      type: String,
      default: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200',
    },
    bannerImages: [String],
    gallery: [String],
    description: {
      type: String,
      default: 'An ultra-luxury oceanfront sanctuary featuring world-class hospitality, Michelin-grade dining, and private butler services.',
    },
    policies: {
      checkInTime: { type: String, default: '14:00' },
      checkOutTime: { type: String, default: '11:00' },
      cancellationPolicy: { type: String, default: 'Free cancellation up to 48 hours prior to check-in date.' },
      smokingPolicy: { type: String, default: 'Non-smoking property throughout all indoor suites.' },
      petPolicy: { type: String, default: 'Small pets allowed in designated ground floor villas.' },
      childrenPolicy: { type: String, default: 'Children under 12 stay free with existing bedding.' },
    },
    taxes: {
      gst: { type: Number, default: 18 },
      luxuryTax: { type: Number, default: 5 },
      serviceCharge: { type: Number, default: 10 },
    },
    roomCategories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'RoomCategory',
      },
    ],
    floorDetails: [
      {
        floorNumber: Number,
        floorName: String,
        roomsCount: Number,
      },
    ],
    roomGeneratorSettings: {
      totalFloors: { type: Number, default: 6 },
      roomsPerFloor: { type: Number, default: 20 },
      prefix: { type: String, default: '' },
    },
    amenities: [String],
    facilities: [String],
    paymentMethods: {
      enableUPI: { type: Boolean, default: true },
      enableCard: { type: Boolean, default: true },
      enableNetBanking: { type: Boolean, default: true },
      enableCash: { type: Boolean, default: true },
      bankDetails: {
        bankName: { type: String, default: 'JPMorgan Chase' },
        accountNumber: { type: String, default: '998877665544' },
        ifscCode: { type: String, default: 'CHASUS33XXX' },
        holderName: { type: String, default: 'ImperialStay Hospitality LLC' },
      },
      upiId: { type: String, default: 'imperialstay@jpmorgan' },
      razorpayKey: { type: String, default: 'rzp_live_imperialstay99' },
      stripeKey: { type: String, default: 'pk_live_imperialstay_stripe99' },
    },
    smtpSettings: {
      host: { type: String, default: 'smtp.mailtrap.io' },
      port: { type: Number, default: 2525 },
      email: { type: String, default: 'concierge@imperialstay.com' },
    },
    cloudinarySettings: {
      cloudName: { type: String, default: 'imperialstay_cloud' },
      folder: { type: String, default: 'hotel_media' },
    },
    formatting: {
      invoicePrefix: { type: String, default: 'INV-2026-' },
      invoiceNumberFormat: { type: String, default: 'INV-YYYY-XXXX' },
      salarySlipFormat: { type: String, default: 'PAY-YYYY-MM-XXXX' },
      watermark: { type: String, default: 'IMPERIALSTAY OFFICIAL' },
      theme: { type: String, default: 'dark' },
    },
    hotelStatus: {
      type: String,
      enum: ['Active', 'Under Maintenance', 'Inactive'],
      default: 'Active',
    },
    isSetupCompleted: {
      type: Boolean,
      default: true,
    },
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

export const Hotel = mongoose.model('Hotel', hotelSchema);
