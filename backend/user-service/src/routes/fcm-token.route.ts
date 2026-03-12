import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import FcmTokenController from '../controllers/fcm-token.controller';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/school/:school_id', authenticateApiKey, FcmTokenController.findBySchoolId)

export default router;