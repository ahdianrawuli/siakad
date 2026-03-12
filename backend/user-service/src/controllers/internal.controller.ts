import userService from '../services/user.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DeleteSchema, GetListSchema, UpdateSchema } from '../validations/user.schema';



async function registerUser(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body.user);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await userService.create(req.body.user, '', req.body.user, req.body.additional);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function updateUser(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body.data);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await userService.updateInternal(validate.data, req.params.id, { user_id: req.body.user_data.user_id, school_id: req.body.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }

}

async function deleteUser(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.body.data);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await userService.deleteUserInternal(validate.data, req.params.id, req.body.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }

}

export default {
    registerUser,
    updateUser,
    deleteUser
}