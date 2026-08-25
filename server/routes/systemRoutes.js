import express from 'express';
import { getAuditLogs, exportDatabaseBackup, runNightAudit } from '../controllers/systemController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { ROLES } from '../models/User.js';

const router = express.Router();

router.get('/audit-logs', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN), getAuditLogs);
router.get('/backup-export', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN), exportDatabaseBackup);
router.post('/night-audit', protect, authorize(ROLES.OWNER, ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.ACCOUNTANT), runNightAudit);

export default router;
