import templateService from '../services/template.service';
import HttpError from '../utils/error-handler.utils'
import { GetListSchema, UpdateSchema, DetailSchema, DetailByCodeSchema } from '../validations/template.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await templateService.getList(req.query, req.user_data.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function detail(req: any, res: any, next: any) {
    try {
        const validate = DetailSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await templateService.detail(Number(req.params.id));
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailByCode(req: any, res: any, next: any) {
    try {
        const validate = DetailByCodeSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await templateService.detailByCode(req.params?.code, req.user_data?.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailByCodeInternal(req: any, res: any, next: any) {
    try {
        const validate = DetailByCodeSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await templateService.detailByCode(req.params?.code, req.body?.school_id);
        res.success(users);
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

        const templates = await templateService.update(validate.data, Number(req.params.id), { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(templates);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    detail,
    detailByCode,
    detailByCodeInternal,
    update
}
