import { Router } from 'express';
const router = Router();
import rateLimiter from './config.route';
import schoolFacilitycontroller from '../controllers/school-facility.controller';
import { authorize } from '../middlewares/authorization.middleware';
import { authenticate } from '../middlewares/authenticate.middleware';

router.get('/', [rateLimiter, authenticate, authorize('READ', 'school-facility')], schoolFacilitycontroller.getList)
router.post('/', [rateLimiter, authenticate, authorize('CREATE', 'school-facility')], schoolFacilitycontroller.createSchoolFacility)
router.put('/:id', [rateLimiter, authenticate, authorize('UPDATE', 'school-facility')], schoolFacilitycontroller.updateSchoolFacility)
router.delete('/:id', [rateLimiter, authenticate, authorize('DELETE', 'school-facility')], schoolFacilitycontroller.deleteSchoolFacility)
router.get('/:id', [rateLimiter, authenticate, authorize('READ', 'school-facility')], schoolFacilitycontroller.detailSchoolFacility)

export default router;