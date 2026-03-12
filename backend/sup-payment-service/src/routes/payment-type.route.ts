import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import invoiceController from '../controllers/invoice.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/internal/type/:school_id/:type', [rateLimiter, authenticateApiKey], invoiceController.findPaymentTypeByType)

export default router;