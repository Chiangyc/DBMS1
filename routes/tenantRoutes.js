import express from 'express';
import tenantController from '../controllers/tenantController.js';

const router = express.Router();

router.post('/maintenance', tenantController.submitMaintenance);
router.get('/maintenance', tenantController.getMyMaintenances);
router.patch('/maintenance/:id/cancel', tenantController.cancelMaintenanceRequest);
router.get('/notifications', tenantController.getNotifications);
router.patch('/notifications/:id/read', tenantController.markNotificationAsRead);


export default router;