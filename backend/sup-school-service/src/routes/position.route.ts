import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import positionController from '../controllers/position.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';

router.get('/', [rateLimiter, authenticate, authorize('READ', 'position')], positionController.getList)
router.post('/', [rateLimiter, authenticate, authorize('READ', 'position')], positionController.create)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'position')], positionController.detail)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'position')], positionController.update)

export default router;