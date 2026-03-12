import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import dormitoryController from '../controllers/dormitory.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';

router.post('/room/student', [rateLimiter, authenticate, authorize('CREATE', 'dormitory')], dormitoryController.addDormitoryRoomStudent)

router.post('/room', [rateLimiter, authenticate, authorize('CREATE', 'dormitory')], dormitoryController.createDormitoryRoom)
router.put('/room/:id', [rateLimiter, authenticate, authorize('UPDATE', 'dormitory')], dormitoryController.updateDormitoryRoom)
router.get('/room/:id', [rateLimiter, authenticate, authorize('READ', 'dormitory')], dormitoryController.detailDormitoryRoom)

router.get('/unit', [rateLimiter, authenticate, authorize('READ', 'dormitory')], dormitoryController.getListDormitoryUnit)
router.post('/unit', [rateLimiter, authenticate, authorize('CREATE', 'dormitory')], dormitoryController.createDormitoryUnit)
router.put('/unit/:id', [rateLimiter, authenticate, authorize('UPDATE', 'dormitory')], dormitoryController.updateDormitoryUnit)
router.delete('/unit/:id', [rateLimiter, authenticate, authorize('DELETE', 'dormitory')], dormitoryController.deleteDormitoryUnit)

router.get('/', [rateLimiter, authenticate, authorize('READ', 'dormitory')], dormitoryController.getListDormitory)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'dormitory')], dormitoryController.createDormitory)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'dormitory')], dormitoryController.updateDormitory)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'dormitory')], dormitoryController.detailDormitory)

export default router;