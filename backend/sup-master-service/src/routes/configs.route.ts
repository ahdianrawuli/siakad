import { Router } from 'express';
const router = Router();
import configController from '../controllers/config.controller';
import rateLimiter from './config.route';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';
import { authenticate } from '../middlewares/auth.middleware'

router.get('/', [rateLimiter, authenticateApiKey], configController.getLists);
router.post('/', [rateLimiter, authenticateApiKey], configController.create);
router.put('/:id', [rateLimiter, authenticateApiKey], configController.update);

export default router;