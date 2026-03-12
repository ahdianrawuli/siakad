import districtService from '../services/district.service';
import HttpError from '../utils/error-handler.utils'
import { GetListSchema } from '../validations/district.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await districtService.getList(req.query);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function districtDetail(req: any, res: any, next: any) {
    try {
        if(!req.params.id) {
            return next(new HttpError('ID District wajib diisi', 400))
        }

        const users = await districtService.detail(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function districtByCityId(req: any, res: any, next: any) {
    try {
        if(!req.params.city_id) {
            return next(new HttpError('ID City wajib diisi', 400))
        }

        const users = await districtService.byCityId(req.params.city_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    districtDetail,
    districtByCityId
}