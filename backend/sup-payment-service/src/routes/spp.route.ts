import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import sppController from '../controllers/spp.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';

router.get('/fee', [rateLimiter, authenticate, authorize('READ', 'spp')], sppController.getListSppFee)
router.post('/fee', [rateLimiter, authenticate, authorize('CREATE', 'spp')], sppController.createSppFee)
router.put('/fee/validate', [rateLimiter, authenticate, authorize('CREATE', 'spp')], sppController.validateSppFee)
router.post('/bill/pay', [rateLimiter, authenticate], sppController.paySpp)
router.post('/bill/payment/validate', [rateLimiter, authenticate, authorize('CREATE', 'spp')], sppController.validateSppPayment)
router.get('/bill/student', [rateLimiter, authenticate, authorize('READ', 'spp')], sppController.getListSppListByStudent)

export default router;