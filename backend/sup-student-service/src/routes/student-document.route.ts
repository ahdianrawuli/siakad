import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';

import studentDocumentController from '../controllers/student-document.controller';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';
import { authenticate } from '../middlewares/auth.middleware';

router.get('/', [rateLimiter, authenticateApiKey], studentDocumentController.getList);
router.post('/', [rateLimiter, authenticateApiKey], studentDocumentController.createDocument);

export default router;
