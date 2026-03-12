import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import studentViolationController from '../controllers/student-violation.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/auth.middleware';

router.get('/master', [rateLimiter, authenticate, authorize('READ', 'violation')], studentViolationController.getListMaster)
router.get('/master/:id', [rateLimiter, authenticate, authorize('READ', 'violation')], studentViolationController.getViolationMasterDetail)
router.post('/master', [rateLimiter, authenticate, authorize('CREATE', 'violation')], studentViolationController.createViolationMaster)
router.put('/master/:id', [rateLimiter, authenticate, authorize('UPDATE', 'violation')], studentViolationController.updateViolationMaster)
router.delete('/master/:id', [rateLimiter, authenticate, authorize('DELETE', 'violation')], studentViolationController.deleteViolationMaster)

router.get('/student/list/:student_id', [rateLimiter, authenticate, authorize('READ', 'student-violation')], studentViolationController.getListStudentViolation)
router.get('/student/lists', [rateLimiter, authenticate, authorize('READ', 'student-violation')], studentViolationController.getStudentViolationLists)
router.get('/student/:id', [rateLimiter, authenticate, authorize('READ', 'student-violation')], studentViolationController.getStudentViolationDetail)
router.post('/student', [rateLimiter, authenticate, authorize('CREATE', 'student-violation')], studentViolationController.createStudentViolation)
router.put('/student/:id', [rateLimiter, authenticate, authorize('UPDATE', 'student-violation')], studentViolationController.updateStudentViolation)
router.delete('/student/:id', [rateLimiter, authenticate, authorize('DELETE', 'student-violation')], studentViolationController.deleteStudentViolation)

export default router;