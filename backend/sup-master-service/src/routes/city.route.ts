import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import cityController from '../controllers/city.controller';

router.get('/', [rateLimiter], cityController.getList)
router.get('/:id', [rateLimiter], cityController.cityDetail)
router.get('/province/:province_id', [rateLimiter], cityController.cityByProvinceId)

export default router;