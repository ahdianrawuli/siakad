import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import classController from '../controllers/class.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/school/:school_id', [rateLimiter, authenticateApiKey], classController.detailClassBySchoolId)
router.get('/internal/:id', [rateLimiter, authenticateApiKey], classController.detailClass)

router.get('/homeroom', [rateLimiter, authenticate, authorize('READ', 'class')], classController.getHomeroomList)
router.post('/homeroom', [rateLimiter, authenticate, authorize('CREATE', 'class')], classController.createHomeroomClass)

router.get('/', [rateLimiter, authenticate, authorize('READ', 'class')], classController.getList)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'class')], classController.createClass)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'class')], classController.updateClass)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'class')], classController.deleteClass)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'class')], classController.detailClass)

router.get('/internal/:id', [rateLimiter, authenticateApiKey], classController.detailClass)

export default router;