import mongoose from 'mongoose';

const securitySchema = new mongoose.Schema(
  {
    logNumber: {
      type: String,
      unique: true,
      default: () => `SEC-${Math.floor(100 + Math.random() * 900)}`,
    },
    zone: String,
    event: String,
    cardId: String,
    status: {
      type: String,
      enum: ['Passed', 'Denied', 'Flagged'],
      default: 'Passed',
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const SecurityLog = mongoose.model('SecurityLog', securitySchema);
