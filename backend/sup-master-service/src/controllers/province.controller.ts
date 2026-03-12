import provinceService from '../services/province.service';
import HttpError from '../utils/error-handler.utils'
import { GetListSchema } from '../validations/province.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await provinceService.getList(req.query);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function provinceDetail(req: any, res: any, next: any) {
    try {
        if(!req.params.id) {
            return next(new HttpError('ID Provinsi wajib diisi', 400))
        }

        const users = await provinceService.detail(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    provinceDetail
}