import userService from '../services/user.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DeleteSchema, GetListSchema, UpdateSchema, GetUserPasswordSchema, UpdateUserPasswordSchema } from '../validations/user.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await userService.getList(req.query, req.user_data.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function getListInternal(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await userService.getListInternal(req.query, req.body.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function createUser(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (req.body.school_id !== req.user_data.school_id) {
            return next(new HttpError('Forbidden', 403))
        }

        const users = await userService.create(req.body, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailUser(req: any, res: any, next: any) {
    try {
        const user = await userService.detail(req.body, req.user_data);

        res.success(user);
    } catch (error) {
        next(error)
    }
}

async function updateUser(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await userService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function updateUserPassword(req: any, res: any, next: any) {
    try {
        const validate = UpdateUserPasswordSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (req.params.id !== req.user_data.user_id) {
            return next(new HttpError('Forbidden', 403))
        }

        const users = await userService.updateUserPassword(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deleteUser(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await userService.deleteUser(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function getUserPermissionMenu(req: any, res: any, next: any) {
    try {
        const result = await userService.getUserPermissionMenu(req.user_data.user_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function setFcmToken(req: any, res: any, next: any) {
    try {
        const result = await userService.setFcmToken(req.body, req.user_data)

        res.success(result)
    } catch (error) {
        next(error)
    }
}

async function getUserPassword(req: any, res: any, next: any) {
    try {
        const validate = GetUserPasswordSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await userService.getUserPassword(req.query)

        res.success(result)
    } catch (error) {
        next(error)
    }
}

async function regeneratePassword(req: any, res: any, next: any) {
    try {
        const validate = GetUserPasswordSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await userService.regeneratePassword(req.body, req.user_data)

        res.success(result)
    } catch (error) {
        next(error)
    }
}

async function sendCredentialWa(req: any, res: any, next: any) {
    try {
        const result = await userService.sendCredentialWa(req.body)

        res.success(result)
    } catch (error) {
        next(error)
    }
}

export default {
    getList,
    getListInternal,
    createUser,
    detailUser,
    updateUser,
    deleteUser,
    getUserPermissionMenu,
    setFcmToken,
    getUserPassword,
    regeneratePassword,
    sendCredentialWa,
    updateUserPassword,
}