import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import provinceController from '../controllers/province.controller';

router.get('/', [rateLimiter], provinceController.getList)
router.get('/:id', [rateLimiter], provinceController.provinceDetail)

export default router;