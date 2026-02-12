import express from 'express';
import { getAllDoctors, getDoctor, updateDoctor, deleteDoctor } from '../controllers/doctorController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getAllDoctors);
router.get('/:id', getDoctor);
router.put('/:id', authorize('admin'), updateDoctor);
router.delete('/:id', authorize('admin'), deleteDoctor);

export default router;
