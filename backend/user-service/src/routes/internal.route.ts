import { Router } from 'express';
const router = Router();
import internalController from '../controllers/internal.controller';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

router.post('/user/register', [authenticateApiKey], internalController.registerUser)
router.put('/user/update/:id', [authenticateApiKey], internalController.updateUser)
router.delete('/user/delete/:id', [authenticateApiKey], internalController.deleteUser)

export default router;