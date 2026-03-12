import HttpError from '../utils/error-handler.utils'

import positionService from '../services/position.service';
import { GetListSchema, CreateSchema, UpdateSchema, DetailSchema } from '../validations/position.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await positionService.getList(req.query, req.user_data.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function create(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const newPosition = await positionService.create(req.body, req.user_data);
        res.success(newPosition);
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

        const users = await positionService.detail(Number(req.params.id));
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

        const updatedPosition = await positionService.update(Number(req.params.id), req.body);
        res.success(updatedPosition);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    create,
    detail,
    update,
};