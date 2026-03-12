import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import extracurricularController from '../controllers/extracurricular.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';

router.put('/student/:id', [rateLimiter, authenticate, authorize('UPDATE', 'extracurricular')], extracurricularController.updateExtracurricularStudent)
router.post('/student', [rateLimiter, authenticate, authorize('CREATE', 'extracurricular')], extracurricularController.createExtracurricularStudent)

router.get('/', [rateLimiter, authenticate, authorize('READ', 'extracurricular')], extracurricularController.getListExtracurricular)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'extracurricular')], extracurricularController.createExtracurricular)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'extracurricular')], extracurricularController.detailExtracurricular)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'extracurricular')], extracurricularController.updateExtracurricular)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'extracurricular')], extracurricularController.deleteExtracurricular)

export default router;