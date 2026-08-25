import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema(
  {
    expenseNumber: {
      type: String,
      unique: true,
      default: () => `EXP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    },
    category: {
      type: String,
      enum: [
        'Salary Expense',
        'Maintenance Expense',
        'Purchase Expense',
        'Utility Bills',
        'Restaurant Expense',
        'Laundry Expense',
        'Marketing Expense',
        'Vendor Expense',
        'Miscellaneous Expense',
      ],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    paymentMethod: {
      type: String,
      default: 'Bank Transfer',
    },
    vendorName: String,
    invoiceRef: String,
    paidDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['Paid', 'Pending Approval', 'Cancelled'],
      default: 'Paid',
    },
    notes: String,
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export const Expense = mongoose.model('Expense', expenseSchema);
