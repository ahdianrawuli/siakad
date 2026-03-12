import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import wareportController from '../controllers/wareport.controller';    
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.post('/', [rateLimiter, authenticateApiKey], wareportController.sendWa)

export default router;