import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import menuController from '../controllers/menu.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';

router.get('/', [rateLimiter, authenticate, authorize('READ', 'menu')], menuController.getList)
router.get('/all', [rateLimiter, authenticate], menuController.getListAll)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'menu')], menuController.createMenu)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'menu')], menuController.updateMenu)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'menu')], menuController.deleteMenu)

export default router;