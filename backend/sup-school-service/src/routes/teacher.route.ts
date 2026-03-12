import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import teachercontroller from '../controllers/teacher.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/internal', [authenticateApiKey], teachercontroller.getList)
router.get('/internal/:id', [authenticateApiKey], teachercontroller.detailTeacher)

router.get('/', [rateLimiter, authenticate, authorize('READ', 'school')], teachercontroller.getList)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'school')], teachercontroller.createTeacher)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'school')], teachercontroller.updateTeacher)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'school')], teachercontroller.deleteTeacher)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'school')], teachercontroller.detailTeacher)

export default router;