import { Request } from 'express';
import menuService from '../services/menu.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DeleteSchema, GetListSchema } from '../validations/menu.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await menuService.getList(req.query);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function getListAll(req: any, res: any, next: any) {
    try {
        const users = await menuService.getListAll(req.query, req.user_data);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function createMenu(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await menuService.create(req.body, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function updateMenu(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await menuService.update(req.body, Number(req.params.id), req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deleteMenu(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await menuService.deleteMenu(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    getListAll,
    createMenu,
    updateMenu,
    deleteMenu,
}