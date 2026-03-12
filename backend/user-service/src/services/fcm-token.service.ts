import HttpError from "../utils/error-handler.utils"
import apiClient from "../utils/api-client.utils"

import SchoolFcmTokenModel from "../models/school-fcm-token.model"
import { SchoolIdFcmTokenSchema } from '../validations/fcm-token.schema'

async function findFcmTokenWithCondition(params: SchoolIdFcmTokenSchema): Promise<any> {
    const result = await SchoolFcmTokenModel.findFcmTokenWithCondition({
        school_id: params?.school_id
    }, {
        user: {
            select: {
                name: true,
                username: true,
                entity: true
            }
        }
    })

    return result
}

export default {
    findFcmTokenWithCondition
}