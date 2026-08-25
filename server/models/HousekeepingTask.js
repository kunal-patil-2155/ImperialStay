import mongoose from 'mongoose';

const housekeepingSchema = new mongoose.Schema(
  {
    roomNumber: {
      type: String,
      required: true,
    },
    floor: String,
    taskType: {
      type: String,
      default: 'Deep Clean & Sanitize',
    },
    assignedStaff: {
      type: String,
      default: 'Maria Santos',
    },
    priority: {
      type: String,
      enum: ['High', 'Medium', 'Low', 'Urgent'],
      default: 'High',
    },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Inspected', 'Completed'],
      default: 'In Progress',
    },
    startTime: String,
    completionTime: String,
    notes: String,
  },
  { timestamps: true }
);

export const HousekeepingTask = mongoose.model('HousekeepingTask', housekeepingSchema);
