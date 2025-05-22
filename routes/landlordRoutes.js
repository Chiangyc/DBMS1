import express from 'express';
import landlordController from '../controllers/landlordController.js';

const router = express.Router();


router.get('/maintenance', landlordController.getAllMaintenances);
router.patch('/maintenance/:id', landlordController.updateMaintenanceStatus);
router.patch('/maintenance/:id/reject', landlordController.rejectMaintenanceRequest);

export default router;
