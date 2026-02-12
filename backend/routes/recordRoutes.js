import express from 'express';
import { getAllRecords, getRecord, createRecord, updateRecord, deleteRecord } from '../controllers/recordController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getAllRecords);
router.get('/:id', getRecord);
router.post('/', authorize('admin', 'doctor'), createRecord);
router.put('/:id', authorize('admin', 'doctor'), updateRecord);
router.delete('/:id', authorize('admin'), deleteRecord);

export default router;
