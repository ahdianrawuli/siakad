import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import SchoolRegistrationPathController from '../controllers/school-registration-path.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/all', [rateLimiter, authenticateApiKey], SchoolRegistrationPathController.getAllLists);
router.get('/internal/detail/:id', [rateLimiter, authenticateApiKey], SchoolRegistrationPathController.detail)
router.get('/internal/:school_id', [rateLimiter, authenticateApiKey], SchoolRegistrationPathController.getListInternal);
router.get('/', [rateLimiter, authenticate], SchoolRegistrationPathController.getList);
router.get('/:id', [rateLimiter, authenticate], SchoolRegistrationPathController.detail);
router.post('/', [rateLimiter, authenticate], SchoolRegistrationPathController.create);
router.put('/:id', [rateLimiter, authenticate], SchoolRegistrationPathController.update);

export default router;