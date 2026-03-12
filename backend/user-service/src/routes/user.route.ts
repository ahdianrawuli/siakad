import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import userController from '../controllers/user.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/internal', [rateLimiter, authenticateApiKey], userController.getListInternal)
router.get('/', [rateLimiter, authenticate, authorize('READ', 'user')], userController.getList)
router.get('/me/menu', [rateLimiter, authenticate], userController.getUserPermissionMenu)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'user')], userController.createUser)
router.get('/detail', [rateLimiter, authenticate, authorize('READ', 'user')], userController.detailUser)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'user')], userController.updateUser)
router.put('/password/:id', [rateLimiter, authenticate, authorize('UPDATE', 'user')], userController.updateUserPassword)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'user')], userController.deleteUser)
router.post('/update-fcm-token', [rateLimiter, authenticate], userController.setFcmToken)
router.get('/password', [rateLimiter, authenticate], userController.getUserPassword);
router.post('/password', [rateLimiter, authenticate], userController.regeneratePassword);
router.post('/send-credential-wa', [rateLimiter, authenticate], userController.sendCredentialWa);

export default router;