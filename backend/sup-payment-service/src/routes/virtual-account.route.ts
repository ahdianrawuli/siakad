import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import virtualController from '../controllers/virtual-account.controller';

router.post('/account/create-psb', [rateLimiter], virtualController.createPSBFeeBilling)
router.post('/account/create-va', [rateLimiter], virtualController.createVaBilling)
router.put('/account/update', [rateLimiter], virtualController.updateBilling)
router.post('/account/inquiry', [rateLimiter], virtualController.inquiry)
router.post('/account/callback', [rateLimiter], virtualController.callback)
router.post('/account/callback2', [rateLimiter], virtualController.callback2)
router.post('/account/decode', [rateLimiter], virtualController.decodeData)

export default router;