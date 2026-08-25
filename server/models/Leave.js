import mongoose from 'mongoose';

const leaveSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true,
    },
    employeeName: String,
    leaveType: {
      type: String,
      enum: ['Casual Leave', 'Sick Leave', 'Paid Vacation', 'Maternity/Paternity'],
      default: 'Casual Leave',
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    daysCount: {
      type: Number,
      required: true,
      default: 1,
    },
    reason: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    approvedBy: String,
  },
  { timestamps: true }
);

export const Leave = mongoose.model('Leave', leaveSchema);
