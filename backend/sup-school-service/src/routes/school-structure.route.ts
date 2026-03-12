import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import schoolStructureController from '../controllers/school-structure.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';

router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'staff')], schoolStructureController.createSchoolStructure)
// router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'staff')], schoolStructureController.updateStaff)
// router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'staff')], schoolStructureController.deleteStaff)
// router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'staff')], schoolStructureController.detailStaff)

export default router;