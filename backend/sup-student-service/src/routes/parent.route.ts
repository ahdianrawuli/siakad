import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import parentController from '../controllers/parent.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/auth.middleware';

router.get('/', [rateLimiter, authenticate, authorize('READ', 'parent')], parentController.getList)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'parent')], parentController.createparent)
router.get('/groupby', [rateLimiter, authenticate, authorize('READ', 'parent')], parentController.groupBy)

export default router;