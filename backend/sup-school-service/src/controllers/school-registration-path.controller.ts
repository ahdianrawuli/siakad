import HttpError from '../utils/error-handler.utils'

import { GetListSchema, CreateSchema, UpdateSchema } from '../validations/school-registration-path.schema'
import SchoolRegistrationPathService from '../services/school-registration-path.service'

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await SchoolRegistrationPathService.getList(validate.data, req.user_data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getListInternal(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await SchoolRegistrationPathService.getListInternal(validate.data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getAllLists(req: any, res: any, next: any) {
    try {
        const result = await SchoolRegistrationPathService.getAllLists();
        
        res.success(result)
    } catch (error) {
        next(error)
    }
}

async function create(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await SchoolRegistrationPathService.create(req.body, req.user_data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function update(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const registrationPath = await SchoolRegistrationPathService.update(validate.data, req.params.id, req.user_data);
        res.success(registrationPath);
    } catch (error) {
        next(error)
    }
};

async function detail(req: any, res: any, next: any) {
    try {
        const registrationPath = await SchoolRegistrationPathService.detail(req.params.id);
        res.success(registrationPath);
    } catch (error) {
        next(error)
    }
};

const SchoolRegistrationPathController = {
    getList,
    getListInternal,
    getAllLists,
    create,
    update,
    detail
};

export default SchoolRegistrationPathController;