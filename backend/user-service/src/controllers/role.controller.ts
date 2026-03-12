import roleService from '../services/role.service';
import HttpError from '../utils/error-handler.utils'
import { ActivationSchema, CreateSchema, DeleteSchema, GetListSchema, SetPermissionSchema, UpdateSchema } from '../validations/role.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await roleService.getList(req.query, req.user_data.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detail(req: any, res: any, next: any) {
    try {
        const users = await roleService.detail(req.params?.id, req.user_data);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function createRole(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (req.body.school_id !== req.user_data.school_id) {
            return next(new HttpError('Forbidden', 403))
        }

        const users = await roleService.create(req.body, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function updateRole(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await roleService.update(validate.data, Number(req.params.id), { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

// not used for now
async function activationRole(req: any, res: any, next: any) {
    try {
        const validate = ActivationSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await roleService.activation(req.params, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deleteRole(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await roleService.deleteRole(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function setPermission(req: any, res: any, next: any) {
    try {
        const validate = SetPermissionSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await roleService.setPermission(validate.data, Number(req.params.id), { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    detail,
    createRole,
    updateRole,
    deleteRole,
    activationRole,
    setPermission,
}