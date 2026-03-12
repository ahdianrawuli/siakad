import villageService from '../services/village.service';
import HttpError from '../utils/error-handler.utils'
import { GetListSchema } from '../validations/village.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await villageService.getList(req.query);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function villageDetail(req: any, res: any, next: any) {
    try {
        if(!req.params.id) {
            return next(new HttpError('ID Village wajib diisi', 400))
        }

        const users = await villageService.detail(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function villageByDistrictId(req: any, res: any, next: any) {
    try {
        if(!req.params.district_id) {
            return next(new HttpError('ID District wajib diisi', 400))
        }

        const users = await villageService.byDistrictId(req.params.district_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    villageDetail,
    villageByDistrictId
}