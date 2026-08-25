import mongoose from 'mongoose';

const auditLogSchema = new mongoose.Schema(
  {
    user: String,
    role: String,
    action: {
      type: String,
      required: true,
    },
    ipAddress: String,
    details: String,
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export const AuditLog = mongoose.model('AuditLog', auditLogSchema);
