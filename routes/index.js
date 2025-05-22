import express from 'express';
import authRoutes from './authRoutes.js';
import tenantRoutes from './tenantRoutes.js';
import landlordRoutes from './landlordRoutes.js';
import propertyRoutes from './propertyRoutes.js';       
import roomRoutes from './roomRoutes.js';            
import announcementRoutes from './announcementRoutes.js'; 
import expenseRoutes from './expenseRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/tenant', tenantRoutes);
router.use('/landlord', landlordRoutes);

router.use('/property', propertyRoutes);
router.use('/room', roomRoutes);
router.use('/announcement', announcementRoutes);
router.use('/expense', expenseRoutes);

export default router;
