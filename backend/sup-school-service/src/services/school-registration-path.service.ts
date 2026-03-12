import HttpError from "../utils/error-handler.utils"

import {
    GetListSchema,
    CreateSchema,
    UpdateSchema
} from "../validations/school-registration-path.schema"
import {
    findSchool
} from "../models/school.model";

import {
    SchoolRegistrationPathWhereInput,
} from "../types/prisma.types"

import {
    SchoolRegistrationPathStatus
} from "../generated/client"
import SchoolRegistrationPathModel from "../models/school-registration-path.model"

async function _validateDuplicateSchoolRegistrationPath(code: string, school_id: string) {
    return SchoolRegistrationPathModel.findSchoolRegistrationPath({
        code,
        school_id,
    });
}

async function _validateRegistrationPath(id: string) {
    return SchoolRegistrationPathModel.findSchoolRegistrationPath({
        id
    })
}

async function getList(payload: GetListSchema, user_data: any): Promise<any> {
    const {
        status
    } = payload

    const selectedStatus: SchoolRegistrationPathStatus | undefined = payload.status

    const selectedSchool = await findSchool({
        id: user_data?.school_id
    });

    if (!selectedSchool) {
        throw new HttpError('Selected School data not found', 400)
    }

    const condition: SchoolRegistrationPathWhereInput = {
        school_id: user_data.school_id,
        ...(selectedStatus && { status: selectedStatus }),
    }

    const registration_paths = await SchoolRegistrationPathModel.findSchoolRegistrationPathsWithCondition(condition, { name: 'asc' });

    return registration_paths
}

async function getListInternal(payload: GetListSchema): Promise<any> {
    const {
        school_id
    } = payload

    const selectedSchool = await findSchool({
        id: school_id
    });

    if (!selectedSchool) {
        throw new HttpError('Selected School data not found', 400)
    }

    const condition: SchoolRegistrationPathWhereInput = {
        school_id,
        // status: SchoolRegistrationPathStatus.ACTIVE
    }

    const registration_paths = await SchoolRegistrationPathModel.findSchoolRegistrationPathsWithCondition(condition, { name: 'asc' });

    return registration_paths
}

async function getAllLists(): Promise<any> {
    return await SchoolRegistrationPathModel.findAllSchoolRegistrationPath();
}

async function create(payload: CreateSchema, user_data: any): Promise<any> {
    const {
        name,
        code,
    } = payload;

    const findDuplicate = await _validateDuplicateSchoolRegistrationPath(code, user_data.school_id);

    if (findDuplicate) {
        throw new HttpError('Registration Path has been created!', 400)
    }

    const newRegistrationPath = await SchoolRegistrationPathModel.createSchoolRegistrationPath({
        school_id: user_data.school_id,
        name,
        code,
        created_by: user_data.user_id,
    });

    if (!newRegistrationPath) {
        throw new HttpError('Something went wrong!', 500)
    }

    return newRegistrationPath;
}

async function update(payload: UpdateSchema, id: string, user_data: any): Promise<any> {
    const {
        name,
        code,
        status,
    } = payload

    const findRegistrationPath = await _validateRegistrationPath(id)
    if (!findRegistrationPath) {
        throw new HttpError('Registration Path not found', 400);
    }

    return SchoolRegistrationPathModel.updateSchoolRegistrationPath(payload, {
        id
    })
}

async function detail(id: string): Promise<any> {
        const findRegistrationPath = await _validateRegistrationPath(id)
    if (!findRegistrationPath) {
        throw new HttpError('Registration Path not found', 400);
    }

    return await SchoolRegistrationPathModel.findSchoolRegistrationPath({
        id
    })
}

const SchoolRegistrationPathService = {
    getList,
    getListInternal,
    getAllLists,
    create,
    update,
    detail
}

export default SchoolRegistrationPathService;