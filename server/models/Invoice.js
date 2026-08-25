import mongoose from 'mongoose';

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    invoicePrefix: {
      type: String,
      default: 'INV-2026-',
    },
    invoiceDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: Date,
    status: {
      type: String,
      enum: ['Draft', 'Issued', 'Paid', 'Partially Paid', 'Cancelled', 'Refunded'],
      default: 'Issued',
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
    },
    customerName: {
      type: String,
      required: [true, 'Customer name is required'],
    },
    customerEmail: String,
    customerGstin: String,
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
    },
    bookingNumber: String,
    roomNumber: String,
    items: [
      {
        description: { type: String, required: true },
        quantity: { type: Number, default: 1 },
        unitPrice: { type: Number, required: true },
        amount: { type: Number, required: true },
      },
    ],
    financials: {
      subtotal: { type: Number, required: true },
      discountAmount: { type: Number, default: 0 },
      couponCode: { type: String, default: '' },
      gstAmount: { type: Number, default: 0 },
      gstRate: { type: Number, default: 18 },
      luxuryTaxAmount: { type: Number, default: 0 },
      luxuryTaxRate: { type: Number, default: 5 },
      serviceChargeAmount: { type: Number, default: 0 },
      serviceChargeRate: { type: Number, default: 10 },
      grandTotal: { type: Number, required: true },
      paidAmount: { type: Number, default: 0 },
      pendingAmount: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' },
    },
    payments: [
      {
        paymentMethod: { type: String, default: 'Credit Card' },
        transactionId: String,
        amount: Number,
        paidAt: { type: Date, default: Date.now },
      },
    ],
    qrCode: {
      type: String,
      default: '',
    },
    digitalSignature: {
      type: String,
      default: 'DIGITAL-SIG-IMPERIALSTAY-ROYAL-FINANCE',
    },
    pdfUrl: String,
    emailSent: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

invoiceSchema.index({ customerName: 1 });
invoiceSchema.index({ status: 1 });

export const Invoice = mongoose.model('Invoice', invoiceSchema);

