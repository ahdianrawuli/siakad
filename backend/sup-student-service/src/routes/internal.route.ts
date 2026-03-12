import { Router } from 'express';
const router = Router();
import internalController from '../controllers/internal.controller';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.post('/student/class', [authenticateApiKey], internalController.createStudentClass)
router.put('/student/class/:id', [authenticateApiKey], internalController.updateStudentClass)
router.get('/student/class', [authenticateApiKey], internalController.getStudentClass)
router.get('/student/class/count/:class_id', [authenticateApiKey], internalController.getStudentClassCount)
router.put('/student/class/bulk/:id', [authenticateApiKey], internalController.updateBulkkStudentClass)

router.get('/student/grade/:grade/program-study/:program_study', [authenticateApiKey], internalController.getStudentByGradeAndProgramStudy)

router.get('/student/school/count/:school_id', [authenticateApiKey], internalController.getStudentSchoolCount)

export default router;