import { Router } from 'express';
const router = Router();
import authController from '../controllers/auth.controller';
import rateLimiter from './config.route';
import { authenticate } from '../middlewares/authenticate.middleware';

router.post('/register', [rateLimiter, authenticate], authController.register)
router.post('/login', rateLimiter, authController.login)
router.post('/verify-phone', rateLimiter, authController.verifyPhoneNumber)
router.post('/refresh-token', rateLimiter, authController.refreshToken)
router.get('/check-access', authController.checkAccess)
router.post('/signout', rateLimiter, authController.signOut)

export default router;