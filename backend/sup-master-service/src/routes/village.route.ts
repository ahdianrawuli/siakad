import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import villageController from '../controllers/village.controller';

router.get('/', [rateLimiter], villageController.getList)
router.get('/:id', [rateLimiter], villageController.villageDetail)
router.get('/district/:district_id', [rateLimiter], villageController.villageByDistrictId)

export default router;