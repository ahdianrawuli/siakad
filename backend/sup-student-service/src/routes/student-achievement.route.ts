import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import studentAchievementController from '../controllers/student-achievement.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/auth.middleware';

router.get('', [rateLimiter, authenticate, authorize('READ', 'student-achievement')], studentAchievementController.getListStudentAchievement)
router.post('', [rateLimiter, authenticate, authorize('CREATE', 'student-achievement')], studentAchievementController.createStudentAchievement)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'student-achievement')], studentAchievementController.getStudentAchievementDetail)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'student-achievement')], studentAchievementController.updateStudentAchievement)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'student-achievement')], studentAchievementController.deleteStudentAchievement)

export default router;