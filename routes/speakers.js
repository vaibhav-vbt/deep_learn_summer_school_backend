import express from 'express';
import {
  getSpeakers,
  getAllSpeakersAdmin,
  getSpeaker,
  createSpeaker,
  updateSpeaker,
  deleteSpeaker
} from '../controllers/speakerController.js';
import { protect } from '../middleware/auth.js';
import { adminOnly } from '../middleware/admin.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/', getSpeakers);
router.get('/:id', getSpeaker);

// Admin routes
router.get('/admin/all', protect, adminOnly, getAllSpeakersAdmin);
router.post('/', protect, adminOnly, upload.single('image'), createSpeaker);
router.put('/:id', protect, adminOnly, upload.single('image'), updateSpeaker);
router.delete('/:id', protect, adminOnly, deleteSpeaker);

export default router;
