import cityService from '../services/city.service';
import HttpError from '../utils/error-handler.utils'
import { GetListSchema } from '../validations/city.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await cityService.getList(req.query);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function cityDetail(req: any, res: any, next: any) {
    try {
        if(!req.params.id) {
            return next(new HttpError('ID City wajib diisi', 400))
        }

        const users = await cityService.detail(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function cityByProvinceId(req: any, res: any, next: any) {
    try {
        if(!req.params.province_id) {
            return next(new HttpError('ID Province wajib diisi', 400))
        }

        const users = await cityService.byProvinceId(req.params.province_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    cityDetail,
    cityByProvinceId
}