import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema(
  {
    ticketNumber: {
      type: String,
      unique: true,
      default: () => `TKT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },
    customerName: String,
    roomNumber: String,
    category: {
      type: String,
      enum: ['Housekeeping', 'Maintenance', 'Billing', 'Dining', 'Staff Behavior', 'Noise', 'Other'],
      default: 'Housekeeping',
    },
    subject: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Urgent'],
      default: 'High',
    },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
      default: 'Open',
    },
    assignedStaff: String,
    resolutionNotes: String,
  },
  { timestamps: true }
);

export const Complaint = mongoose.model('Complaint', complaintSchema);
