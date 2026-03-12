import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import registrationController from '../controllers/registration.controller';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';
import { authenticate } from '../middlewares/auth.middleware';
import { authorize } from '../middlewares/authorization.middleware';

router.post('/parent/', [rateLimiter, authenticateApiKey], registrationController.getDetailByParentId)
router.get('/summary/:school_id', [rateLimiter, authenticate], registrationController.getRegistrationSummary)
router.get('/history', [rateLimiter, authenticate], registrationController.getHistoryList)
router.get('/', [rateLimiter, authenticate, authorize('READ', 'registration')], registrationController.getLists)
router.put('/:id', [rateLimiter, authenticate], registrationController.updateStudentRegistration)
router.delete('/:id', [rateLimiter, authenticate], registrationController.deleteStudentRegistration);
router.get('/export', [rateLimiter, authenticate], registrationController.exportData);
router.post('/approval', [rateLimiter, authenticate], registrationController.approveRegistration);
router.get('/groupby', [rateLimiter, authenticate], registrationController.groupBy)
router.post('/ppdb/info', [rateLimiter, authenticateApiKey], registrationController.updatePpdbInfo);
router.post('/total/by-ppdb', [rateLimiter, authenticate], registrationController.getTotalRegistrationByPpdb)
router.post('/change-gc-storage', [rateLimiter], registrationController.changeGCStorageName)

export default router;