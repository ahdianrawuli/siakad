import HttpError from '../utils/error-handler.utils'
import schoolConfigService from '../services/school-config.service'
import {
    findSchoolConfigByCodeSchema
} from "../validations/school-config.schema"

async function schoolConfigByCode(req: any, res: any, next: any) {
    try {
        const validate = findSchoolConfigByCodeSchema.safeParse(req.body)

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await schoolConfigService.getSchoolConfigByCode(req.body);
        res.success(result)
    } catch (error) {
        next(error)
    }
}

const schoolConfig = {
    schoolConfigByCode
}

export default schoolConfig;