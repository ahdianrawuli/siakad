import classService from '../services/class.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DetailSchema, DeleteSchema, GetListSchema, UpdateSchema, SchoolIdSchema, CreateHomeroomSchema } from '../validations/class.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await classService.getList(req.query, req.user_data.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function getHomeroomList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await classService.getHomeroomList(req.query, req.user_data.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function createClass(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await classService.create(req.body, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function createHomeroomClass(req: any, res: any, next: any) {
    try {
        const validate = CreateHomeroomSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await classService.addClassHomeroom(validate.data, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function updateClass(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await classService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deleteClass(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await classService.deleteClass(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailClass(req: any, res: any, next: any) {
    try {
        const validate = DetailSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await classService.getClassDetail(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailClassBySchoolId(req: any, res: any, next: any) {
    try {
        const validate = SchoolIdSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await classService.getClassBySchoolId(req.params.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
}

export default {
    getList,
    getHomeroomList,
    createClass,
    createHomeroomClass,
    updateClass,
    deleteClass,
    detailClass,
    detailClassBySchoolId
}