import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      unique: true,
      default: () => `EMP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    photoUrl: {
      type: String,
      default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    dob: Date,
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      default: 'Female',
    },
    bloodGroup: { type: String, default: 'O+' },
    address: {
      street: { type: String, default: '45 Executive Boulevard' },
      city: { type: String, default: 'Beverly Hills' },
      state: { type: String, default: 'California' },
      country: { type: String, default: 'United States' },
    },
    emergencyContact: {
      name: { type: String, default: 'Arthur Vance' },
      phone: { type: String, default: '+1 (310) 999-0011' },
      relation: { type: String, default: 'Spouse' },
    },
    kycDocuments: {
      aadhaar: { type: String, default: '9900-8877-6655' },
      pan: { type: String, default: 'ABCDE1234F' },
      passport: { type: String, default: 'US-9988223' },
      drivingLicense: { type: String, default: 'DL-CAL-887766' },
      resumeUrl: String,
    },
    joiningDate: {
      type: Date,
      default: Date.now,
    },
    department: {
      type: String,
      enum: [
        'Executive Management',
        'Front Office & Reception',
        'Housekeeping & Maintenance',
        'Food & Beverage (Dining)',
        'Accounts & Finance',
        'Security & Operations',
        'Human Resources',
      ],
      default: 'Front Office & Reception',
    },
    designation: {
      type: String,
      default: 'Executive Guest Relations Lead',
    },
    branch: {
      type: String,
      default: 'Main Resort Wing',
    },
    reportingManager: {
      type: String,
      default: 'Victoria Vance (General Manager)',
    },
    employmentType: {
      type: String,
      enum: ['Full-Time Permanent', 'Part-Time', 'Contractual', 'Internship'],
      default: 'Full-Time Permanent',
    },
    status: {
      type: String,
      enum: ['Pending Approval', 'Active', 'Rejected', 'Suspended', 'Terminated', 'Deactivated'],
      default: 'Pending Approval',
    },
    approvalHistory: [
      {
        action: String,
        performedBy: String,
        date: { type: Date, default: Date.now },
        reason: String,
      },
    ],
    salaryStructure: {
      baseSalary: { type: Number, required: true, default: 4500 },
      housingAllowance: { type: Number, default: 800 },
      transportAllowance: { type: Number, default: 400 },
      pfDeduction: { type: Number, default: 350 },
      taxDeduction: { type: Number, default: 450 },
      netSalary: { type: Number, default: 4900 },
    },
    leaveBalance: {
      casualLeave: { type: Number, default: 12 },
      sickLeave: { type: Number, default: 10 },
      paidLeave: { type: Number, default: 15 },
    },
    performanceRating: {
      type: Number,
      default: 4.8,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export const Employee = mongoose.model('Employee', employeeSchema);

