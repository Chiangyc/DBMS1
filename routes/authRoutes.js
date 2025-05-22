import express from 'express';
import { register, login, logout, updateProfile, getCurrentUserInfo } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout)
router.post('/edit', updateProfile)
router.get('/info', getCurrentUserInfo)

export default router;
