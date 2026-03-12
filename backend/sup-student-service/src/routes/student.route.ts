import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import studentController from '../controllers/student.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/auth.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.post('/internal/regenerate', [rateLimiter, authenticateApiKey], studentController.regenerateStudentExamCard)
router.put('/internal/register/status/:id', [rateLimiter, authenticateApiKey], studentController.internalUpdateRegistrationStatus)
router.put('/internal/update/:id', [rateLimiter, authenticateApiKey], studentController.internalUpdateStudent)
router.get('/internal/:id', [rateLimiter, authenticateApiKey], studentController.getStudentDetail)

router.get('/groupby', [rateLimiter, authenticate, authorize('READ', 'student')], studentController.groupBy)
router.get('/', [rateLimiter, authenticate, authorize('READ', 'student')], studentController.getList)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'student')], studentController.getStudentDetail)
router.get('/register/status/check/:identifier', [rateLimiter, authenticateApiKey], studentController.getRegistrationStatusDetail);
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'student')], studentController.createStudent)
router.post('/register', [rateLimiter], studentController.register)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'student')], studentController.updateStudent)
router.put('/register/status/:id', [rateLimiter, authenticate, authorize('UPDATE', 'student')], studentController.UpdateRegistrationStatus)
router.get('/register/history/:id', [rateLimiter, authenticate, authorize('READ', 'student')], studentController.getRegsitrationHistoryList)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'student')], studentController.deleteStudent)
router.get('/exam/:student_id', [rateLimiter], studentController.generateExamCard)

router.put('/registration/:id', [rateLimiter, authenticate, authorize('UPDATE', 'student')], studentController.updateStudentRegistrationInfo)

export default router;