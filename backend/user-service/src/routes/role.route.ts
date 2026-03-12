import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import roleController from '../controllers/role.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';

router.get('/', [rateLimiter, authenticate, authorize('READ', 'role')], roleController.getList)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'role')], roleController.detail)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'role')], roleController.createRole)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'role')], roleController.updateRole)
router.put('/activation/:id/:action', [rateLimiter, authenticate, authorize('ACTIVATION', 'role')], roleController.activationRole)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'role')], roleController.deleteRole)
router.put('/permission/:id', [rateLimiter, authenticate], roleController.setPermission)

export default router;