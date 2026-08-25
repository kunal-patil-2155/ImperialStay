import mongoose from 'mongoose';

const payrollSchema = new mongoose.Schema(
  {
    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Employee',
      required: true,
    },
    employeeName: String,
    role: String,
    department: String,
    month: {
      type: String,
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    baseSalary: {
      type: Number,
      required: true,
    },
    housingAllowance: {
      type: Number,
      default: 450,
    },
    bonus: {
      type: Number,
      default: 250,
    },
    overtimePay: {
      type: Number,
      default: 0,
    },
    deductions: {
      type: Number,
      default: 0,
    },
    netSalary: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Paid', 'Processing'],
      default: 'Pending',
    },
    paymentDate: Date,
    pdfUrl: String,
  },
  { timestamps: true }
);

export const Payroll = mongoose.model('Payroll', payrollSchema);
