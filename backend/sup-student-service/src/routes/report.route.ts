import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import reportController from '../controllers/report.controller';

import { authenticate } from '../middlewares/auth.middleware';
import { authorize } from '../middlewares/authorization.middleware';

router.get('/registration-path', [rateLimiter, authenticate, authorize('READ', 'registration')], reportController.summary.registrationPath);
router.get('/region-gender', [rateLimiter, authenticate, authorize('READ', 'registration')], reportController.summary.regionGender);

export default router;