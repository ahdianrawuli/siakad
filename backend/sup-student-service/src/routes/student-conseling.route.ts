import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import studentConselingController from '../controllers/student-conseling.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/auth.middleware';

router.get('/', [rateLimiter, authenticate, authorize('READ', 'student-conseling')], studentConselingController.getListStudentConseling)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'student-conseling')], studentConselingController.createStudentConseling)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'student-conseling')], studentConselingController.getStudentConselingDetail)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'student-conseling')], studentConselingController.updateStudentConseling)
router.put('/approval/:id', [rateLimiter, authenticate, authorize('UPDATE', 'student-conseling')], studentConselingController.approveStudentConseling)
router.put('/result/:id', [rateLimiter, authenticate, authorize('UPDATE', 'student-conseling')], studentConselingController.resultStudentConseling)
router.put('/ack/:id', [rateLimiter, authenticate, authorize('UPDATE', 'student-conseling')], studentConselingController.ackStudentConseling)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'student-conseling')], studentConselingController.deleteStudentConseling)

export default router;