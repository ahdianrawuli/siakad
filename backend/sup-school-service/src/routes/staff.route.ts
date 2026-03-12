import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import stafffController from '../controllers/staff.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';

router.get('/', [rateLimiter, authenticate, authorize('READ', 'staff')], stafffController.getList)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'staff')], stafffController.createStaff)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'staff')], stafffController.updateStaff)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'staff')], stafffController.deleteStaff)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'staff')], stafffController.detailStaff)

export default router;