import FcmTokenService from '../services/fcm-token.service';
import HttpError from '../utils/error-handler.utils'

import { SchoolIdFcmTokenSchema } from '../validations/fcm-token.schema';

async function findBySchoolId(req: any, res: any, next: any) {
    try {
        const validate = SchoolIdFcmTokenSchema.safeParse(req.params)

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const fcmTokens = await FcmTokenService.findFcmTokenWithCondition(validate.data);
        res.success(fcmTokens);
    } catch (error) {
        next(error)
    }
}

export default {
    findBySchoolId
}