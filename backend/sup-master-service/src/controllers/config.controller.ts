import configService from "../services/config.service";
import HttpError from '../utils/error-handler.utils'

import {
    configCreateSchema,
    configListsSchema
} from '../validations/config.schema';

async function getLists(req: any, res: any, next: any) {
    try {
        const validate = configListsSchema.safeParse(req.query)

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await configService.getConfigLists(validate.data);
        res.success(result)
    } catch (error) {
        next(error)
    }
}

async function create(req: any, res: any, next: any) {
    try {
        const validate = configCreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues));
        }

        const result = await configService.crateConfig(validate.data)

        res.success(result)
    } catch (error) {
        next(error)
    }
}

async function update(req: any, res: any, next: any) {
    try {
        const validate = configCreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues));
        }

        const result = await configService.updateConfig(validate.data, Number(req.params?.id))

        res.success(result)
    } catch (error) {
        next(error)
    }
}

const configController = {
    getLists,
    create,
    update
}

export default configController