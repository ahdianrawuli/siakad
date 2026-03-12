import teacherService from '../services/teacher.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DeleteSchema, GetListSchema, UpdateSchema } from '../validations/teacher.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await teacherService.getList(req.query, req?.user_data?.school_id || undefined);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function createTeacher(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await teacherService.create(req.body, req.user_data.user_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function updateTeacher(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await teacherService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deleteTeacher(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await teacherService.deleteTeacher(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailTeacher(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await teacherService.getTeacherDetail(req.params.id, req?.user_data?.user_id || undefined);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    createTeacher,
    updateTeacher,
    deleteTeacher,
    detailTeacher,
}