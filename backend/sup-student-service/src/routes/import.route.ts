import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import importController from '../controllers/import.controller';
import { uploadExcel } from '../middlewares/upload.middleware';

router.post('/registration', uploadExcel.single('file'), [rateLimiter], importController.dataRegistration)
router.post('/entrance-exam', uploadExcel.single('file'), [rateLimiter], importController.entranceExam)

export default router;