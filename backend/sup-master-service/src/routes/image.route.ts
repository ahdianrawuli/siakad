import multer from 'multer';
import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import imageController from '../controllers/image.controller';

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

router.post('/single', [rateLimiter], imageController.single)
router.post('/multiple', [rateLimiter], imageController.multiple)
router.post(
    '/single-form',
    [rateLimiter, upload.single('file')],
    imageController.singleForm
)

export default router;