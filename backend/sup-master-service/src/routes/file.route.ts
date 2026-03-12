import multer from 'multer';
import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import fileController from '../controllers/file.controller';

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

router.post('/single', [rateLimiter], fileController.single)
router.post('/multiple', [rateLimiter], fileController.multiple)
router.post(
  "/single-form",
  [rateLimiter, upload.single("file")],
  fileController.singleForm
);

export default router;