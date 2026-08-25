import { AuditLog } from '../models/AuditLog.js';

export const logAudit = (actionName) => {
  return async (req, res, next) => {
    res.on('finish', async () => {
      if (res.statusCode >= 200 && res.statusCode < 400) {
        try {
          await AuditLog.create({
            user: req.user ? `${req.user.name} (${req.user.email})` : 'Anonymous / Guest',
            role: req.user ? req.user.role : 'Guest',
            action: actionName || `${req.method} ${req.originalUrl}`,
            ipAddress: req.ip || req.connection.remoteAddress,
            details: `Status ${res.statusCode}`,
          });
        } catch (err) {
          console.error('Audit Logging Error:', err);
        }
      }
    });
    next();
  };
};
