import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import schoolcontroller from '../controllers/school.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/internal/:id', [authenticateApiKey], schoolcontroller.detailSchool)

router.get('/name', [rateLimiter, authenticateApiKey], schoolcontroller.schoolByName)
router.get('/', [rateLimiter, authenticate, authorize('READ', 'school')], schoolcontroller.getList)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'school')], schoolcontroller.createSchool)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'school')], schoolcontroller.updateSchool)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'school')], schoolcontroller.deleteSchool)
router.get('/foundation/:foundation_id', [rateLimiter, authenticateApiKey], schoolcontroller.getListFoundationSchool)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'school')], schoolcontroller.detailSchool)
router.get('/summary/:id', [rateLimiter, authenticate, authorize('READ', 'school')], schoolcontroller.getSchoolSummary)

export default router;