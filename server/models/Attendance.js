import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true,
    },
    employeeName: String,
    date: {
      type: Date,
      default: Date.now,
    },
    clockIn: {
      type: String,
      default: '09:00 AM',
    },
    clockOut: {
      type: String,
      default: '05:00 PM',
    },
    hoursWorked: {
      type: Number,
      default: 8,
    },
    overtimeHours: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Present', 'Absent', 'Late', 'Half-Day', 'On Leave'],
      default: 'Present',
    },
  },
  { timestamps: true }
);

export const Attendance = mongoose.model('Attendance', attendanceSchema);
