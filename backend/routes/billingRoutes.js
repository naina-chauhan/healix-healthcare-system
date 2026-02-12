import express from 'express';
import { getAllBills, getBill, createBill, updateBill, deleteBill } from '../controllers/billingController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getAllBills);
router.get('/:id', getBill);
router.post('/', authorize('admin'), createBill);
router.put('/:id', authorize('admin'), updateBill);
router.delete('/:id', authorize('admin'), deleteBill);

export default router;
