import HttpError from "../utils/error-handler.utils"

import { 
    findSchoolConfigByCodeSchema
} from "../validations/school-config.schema"
import {
    findSchoolConfigWithCondition,
    findSchoolConfig
} from "../models/school-config.model"

async function getSchoolConfigByCode(payload: findSchoolConfigByCodeSchema): Promise<any> {
    const {
        code
    } = payload

    console.log('CODE : ', code)
    const config = await findSchoolConfig({
        code: code
    })

    console.log('CONFIG : ', config)
    if (config) delete config.id
    return config;
}

const schoolConfig = {
    getSchoolConfigByCode
}

export default schoolConfig;