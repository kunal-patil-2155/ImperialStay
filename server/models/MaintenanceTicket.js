import mongoose from 'mongoose';

const maintenanceSchema = new mongoose.Schema(
  {
    ticketNumber: {
      type: String,
      unique: true,
      default: () => `MNT-${Math.floor(100 + Math.random() * 900)}`,
    },
    equipment: {
      type: String,
      required: true,
    },
    roomNumber: String,
    issue: {
      type: String,
      required: true,
    },
    priority: {
      type: String,
      enum: ['Urgent', 'High', 'Medium', 'Low'],
      default: 'Urgent',
    },
    assignedEmployee: {
      type: String,
      default: 'Robert Vance',
    },
    repairCost: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Under Repair', 'Resolved'],
      default: 'Under Repair',
    },
    completionReport: String,
  },
  { timestamps: true }
);

export const MaintenanceTicket = mongoose.model('MaintenanceTicket', maintenanceSchema);
