import { Router } from 'express';
const router = Router();
import schoolConfigController from '../controllers/school-config.controller';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.get('/', [authenticateApiKey], schoolConfigController.schoolConfigByCode)

export default router;