import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import exportController from '../controllers/export.controller';

import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';
import { authenticate } from '../middlewares/auth.middleware';
import { authorize } from '../middlewares/authorization.middleware';

router.get('/registration_path', [rateLimiter, authenticate, authorize('READ', 'registration')], exportController.report.registrationPath);

export default router;