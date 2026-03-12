import { Router } from 'express';
const router = Router();
import notificationController from '../controllers/notification.controller';
import rateLimiter from './config.route';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';
import { authenticate } from '../middlewares/auth.middleware'

router.post('/send/', [rateLimiter, authenticateApiKey], notificationController.sendNotification)
router.get('/', [rateLimiter, authenticate], notificationController.getNotificaitonLists)

export default router;