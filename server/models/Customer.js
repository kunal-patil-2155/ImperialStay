import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema(
  {
    guestId: {
      type: String,
      unique: true,
      default: () => `GST-2026-${Math.floor(10000 + Math.random() * 90000)}`,
    },
    membershipNumber: {
      type: String,
      unique: true,
      default: () => `MB-ROYAL-${Math.floor(100000 + Math.random() * 900000)}`,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    name: {
      type: String,
      required: [true, 'Guest name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Guest email is required'],
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Guest phone is required'],
    },
    photoUrl: {
      type: String,
      default: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150',
    },
    membershipTier: {
      type: String,
      enum: ['Bronze', 'Silver', 'Gold VIP', 'Platinum VIP', 'Diamond VIP', 'VIP Patron'],
      default: 'Gold VIP',
    },
    loyaltyPoints: {
      type: Number,
      default: 12500,
    },
    walletBalance: {
      type: Number,
      default: 500,
    },
    referralCode: {
      type: String,
      default: () => `REF-${Math.floor(1000 + Math.random() * 9000)}`,
    },
    documents: {
      passportNumber: { type: String, default: 'GB-99882211' },
      aadhaarNumber: { type: String, default: '' },
      panNumber: { type: String, default: '' },
      drivingLicense: { type: String, default: '' },
      visaDetails: { type: String, default: 'B1/B2 Tourist Visa Valid 2028' },
      idDocumentUrl: { type: String, default: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400' },
    },
    personalDetails: {
      nationality: { type: String, default: 'British' },
      gender: { type: String, default: 'Male' },
      dateOfBirth: Date,
      maritalStatus: { type: String, default: 'Married' },
      birthday: { type: String, default: '1985-08-15' },
      anniversary: { type: String, default: '2012-06-20' },
      occupation: { type: String, default: 'Managing Director' },
      company: { type: String, default: 'Cavendish Enterprises Holdings' },
    },
    address: {
      street: { type: String, default: 'Mayfair Square 12' },
      city: { type: String, default: 'London' },
      state: { type: String, default: 'Greater London' },
      country: { type: String, default: 'United Kingdom' },
      postalCode: { type: String, default: 'W1J 8AJ' },
    },
    emergencyContact: {
      name: { type: String, default: 'Lady Victoria Cavendish' },
      phone: { type: String, default: '+44 20 7946 0913' },
      relationship: { type: String, default: 'Spouse' },
    },
    preferences: {
      language: { type: String, default: 'English' },
      currency: { type: String, default: 'USD' },
      dietPreference: { type: String, default: 'Gluten-Free & Vegan' },
      allergies: { type: String, default: 'Peanuts, Shellfish' },
      medicalNotes: { type: String, default: 'Requires feather-free non-allergic bedding' },
      smokingPreference: { type: String, default: 'Non-Smoking' },
      favoriteRoomCategory: { type: String, default: 'Royal Presidential Suite' },
      favoriteFloor: { type: String, default: '5th Floor' },
      favoriteAmenities: [String],
    },
    stayMetrics: {
      visitCount: { type: Number, default: 14 },
      totalNightsStayed: { type: Number, default: 48 },
      lifetimeSpending: { type: Number, default: 48500 },
    },
    flags: {
      isVIP: { type: Boolean, default: true },
      isBlacklisted: { type: Boolean, default: false },
      marketingConsent: { type: Boolean, default: true },
    },
    guestNotes: {
      type: String,
      default: 'Requires chilled Dom Pérignon in suite upon arrival. Prefers top floor ocean view suites.',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export const Customer = mongoose.model('Customer', customerSchema);

