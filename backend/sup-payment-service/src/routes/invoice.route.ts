import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import invoiceController from '../controllers/invoice.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';
import { authenticateApiKey } from '../middlewares/auth-apikey.middleware';

// router.get('/', [rateLimiter, authenticate, authorize('READ', 'invoice')], invoiceController.getList)
router.get('/batch', [rateLimiter, authenticateApiKey], invoiceController.getListsBatch)
router.get('/', [rateLimiter, authenticate], invoiceController.getList)
router.get('/:id', [rateLimiter, authenticate], invoiceController.getInvoiceDetail)
router.post('/', [rateLimiter, authenticate], invoiceController.createInvoice)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'invoice')], invoiceController.updateInvoice)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'invoice')], invoiceController.deleteInvoice)
router.post('/pay', [rateLimiter, authenticateApiKey], invoiceController.payInvoice)
router.post('/validate/:id', [rateLimiter, authenticate, authorize('UPDATE', 'invoice')], invoiceController.validateInvoice)
router.get('/student/:student_id', [rateLimiter, authenticateApiKey], invoiceController.getInvoiceByStudentId)

router.post('/internal/validate/:id', [rateLimiter, authenticateApiKey], invoiceController.internalValidateInvoice)
router.post('/internal', [rateLimiter, authenticateApiKey], invoiceController.createInvoice)

export default router;