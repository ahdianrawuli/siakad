import apiClient from '../utils/api-client.utils';

import configModel from '../models/config.model';
import {
    configListsSchema,
    configCreateSchema
} from '../validations/config.schema';
import HttpError from '../utils/error-handler.utils';

async function getConfigLists(payload: configListsSchema): Promise<any> {
    return await configModel.getAllConfig(payload)
}

async function crateConfig(payload: configCreateSchema): Promise<any> {
    const {
        code,
        value
    } = payload

    const configExists = await configModel.getDetail({
        code: code,
        value: value
    })

    if (configExists) {
        throw new HttpError('Config dengan Code dan Value sudah ada. Periksa kembali data anda!', 400);;
    }

    const created = await configModel.createConfig(payload);

    return created;
}

async function updateConfig(payload: configCreateSchema, config_id: number): Promise<any> {
    const {
        code,
        value
    } = payload

    const configExists = await configModel.getDetail({
        id: config_id
    });

    if (!configExists) {
        throw new HttpError('Config tidak di temukan. Periksa kembali data anda!', 400);
    }

    const configDuplicate = await configModel.getDetail({
        code: code,
        value: value
    })

    if (configDuplicate) {
        throw new HttpError('Config dengan Code dan Value sudah ada. Periksa kembali data anda!', 400);;
    }

    const updated = await configModel.updateConfig({
        code: code,
        value: value,
    }, {
        id: config_id
    })

    return updated;
}

const configService = {
    getConfigLists,
    crateConfig,
    updateConfig
}

export default configService;