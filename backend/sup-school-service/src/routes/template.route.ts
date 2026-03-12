import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import templateController from '../controllers/template.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/', [rateLimiter, authenticate, authorize('READ', 'template')], templateController.getList)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'school')], templateController.detail)
router.get('/code/:code', [rateLimiter, authenticate, authorize('READ', 'school')], templateController.detailByCode)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'template')], templateController.update)

router.get('/internal/code/:code', [rateLimiter, authenticateApiKey], templateController.detailByCodeInternal)

export default router;