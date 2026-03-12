import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import districtController from '../controllers/district.controller';

router.get('/', [rateLimiter], districtController.getList)
router.get('/:id', [rateLimiter], districtController.districtDetail)
router.get('/city/:city_id', [rateLimiter], districtController.districtByCityId)

export default router;