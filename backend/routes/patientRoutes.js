import express from 'express';
import { getAllPatients, getPatient, updatePatient, deletePatient } from '../controllers/patientController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', authorize('admin', 'doctor'), getAllPatients);
router.get('/:id', getPatient);
router.put('/:id', authorize('admin'), updatePatient);
router.delete('/:id', authorize('admin'), deletePatient);

export default router;
