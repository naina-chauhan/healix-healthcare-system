import express from 'express';
import { getAllAppointments, getAppointment, createAppointment, updateAppointment, deleteAppointment } from '../controllers/appointmentController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getAllAppointments);
router.get('/:id', getAppointment);
router.post('/', createAppointment);
router.put('/:id', updateAppointment);
router.delete('/:id', authorize('admin', 'patient'), deleteAppointment);

export default router;
