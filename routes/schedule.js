import express from 'express';
import {
  getSchedule,
  getAllSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule,
  addWeek,
  updateWeek,
  deleteWeek
} from '../controllers/scheduleController.js';
import { protect } from '../middleware/auth.js';
import { adminOnly } from '../middleware/admin.js';

const router = express.Router();

// Public routes
router.get('/', getSchedule);

// Admin routes
router.get('/admin', protect, adminOnly, getAllSchedules);
router.post('/', protect, adminOnly, createSchedule);
router.put('/:id', protect, adminOnly, updateSchedule);
router.delete('/:id', protect, adminOnly, deleteSchedule);

// Week management
router.post('/:id/weeks', protect, adminOnly, addWeek);
router.put('/:id/weeks/:weekIndex', protect, adminOnly, updateWeek);
router.delete('/:id/weeks/:weekIndex', protect, adminOnly, deleteWeek);

export default router;
