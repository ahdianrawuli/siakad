import schoolFacilityService from '../services/school-facility.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DeleteSchema, GetListSchema, UpdateSchema } from '../validations/school-facility.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await schoolFacilityService.getList(req.query, req.user_data.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function createSchoolFacility(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if(req.body.school_id !== req.user_data.school_id) {
            return next(new HttpError('Forbidden', 403))
        }

        const users = await schoolFacilityService.create(req.body, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function updateSchoolFacility(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await schoolFacilityService.update(validate.data, Number(req.params.id), {user_id: req.user_data.user_id, school_id: req.user_data.school_id});
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deleteSchoolFacility(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await schoolFacilityService.deleteSchoolFacility(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailSchoolFacility(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await schoolFacilityService.getSchoolFacilityDetail(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    createSchoolFacility,
    updateSchoolFacility,
    deleteSchoolFacility,
    detailSchoolFacility,
}