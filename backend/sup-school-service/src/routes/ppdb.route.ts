import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import ppdbController from '../controllers/ppdb.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/school/:school_id', [rateLimiter, authenticateApiKey], ppdbController.detailPpdbBySchoolId)
router.get('/internal/:id', [rateLimiter, authenticateApiKey], ppdbController.detailPpdb)
router.get('/internal/active/:school_id', [rateLimiter, authenticateApiKey], ppdbController.detailActivePpdb)
router.put('/active/:id', [rateLimiter, authenticate], ppdbController.setActivePpdb)
router.get('/', [rateLimiter, authenticate, authorize('READ', 'ppdb')], ppdbController.getList)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'ppdb')], ppdbController.createPpdb)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'ppdb')], ppdbController.updatePpdb)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'ppdb')], ppdbController.deletePpdb)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'ppdb')], ppdbController.detailPpdb)

export default router;