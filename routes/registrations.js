import express from 'express';
import {
  createRegistration,
  getMyRegistration,
  getAllRegistrations,
  updateRegistrationStatus,
  getRegistration
} from '../controllers/registrationController.js';
import { protect } from '../middleware/auth.js';
import { adminOnly } from '../middleware/admin.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Student routes
router.post('/', 
  protect, 
  upload.fields([
    { name: 'paymentProof', maxCount: 1 },
    { name: 'identityProof', maxCount: 1 }
  ]), 
  createRegistration
);
router.get('/me', protect, getMyRegistration);

// Admin routes
router.get('/', protect, adminOnly, getAllRegistrations);
router.get('/:id', protect, adminOnly, getRegistration);
router.patch('/:id/status', protect, adminOnly, updateRegistrationStatus);

export default router;
