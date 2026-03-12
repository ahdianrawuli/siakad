import { CreateSchema, GetListSchema, UpdateSchema } from "../validations/school-facility.schema"

import { createSchoolFacility, deleteSchoolFacilityModel, findSchoolFacility, findSchoolFacilitysWithCondition, updateSchoolFacility } from "../models/school-facility.model"
import { generateOrderBy, generatePagination, generateTotalPage, validatePhoneNumber } from "../utils/general.utils"
import { SchoolFacilityUncheckedUpdateInput, SchoolFacilityWhereInput } from "../types/prisma.types"
import HttpError from "../utils/error-handler.utils"
import { CreateUserPayload } from "../types/app.types"
import apiClient from "../utils/api-client.utils"
import moment from "moment"

async function getList(params: GetListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: SchoolFacilityWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        school_id,
    };

    let [count, schoolFacilitys] = await findSchoolFacilitysWithCondition(where, qSort, pagination)
    
    const items = (schoolFacilitys || []).map((schoolFacility) => ({
        ...schoolFacility,
        created_by: schoolFacility.created_by,
    }));

    return {
        item: items,
        meta: {
            page: Number(page),
            limit: Number(limit),
            total_page: generateTotalPage(count, Number(limit) || 10),
            total_items: count,
        }
    }
}

async function getSchoolFacilityDetail(id: number, user_id: string): Promise<any> {
    const selectedSchoolFacility = await findSchoolFacility({
        id: Number(id)
    });

    if(!selectedSchoolFacility) {
        throw new HttpError('School Facility not found', 400)
    }
    
    return selectedSchoolFacility
}

async function findById(schoolFacility_id: number): Promise<any> {
    return findSchoolFacility({
        id: schoolFacility_id
    })
}

async function create(payload: CreateSchema, user_id: string): Promise<any> {
    const {
        name,
        school_id,

    } = payload

    const findDuplicate = await _validateDuplicateSchoolFacility(name, school_id);

    if(findDuplicate) {
        throw new HttpError('School Facility name has been taken!', 400)
    }

    const schoolFacility = await createSchoolFacility({
        ...payload,
        created_by: user_id,
    })

    if(!schoolFacility) {
        throw new HttpError('Something went wrong!', 500)
    }

    return schoolFacility
}

async function update(payload: UpdateSchema, school_facility_id: number, user_data: any): Promise<any> {
    const {
        name,
    } = payload

    const {
        user_id,
        school_id,
    } = user_data

    let updateData: SchoolFacilityUncheckedUpdateInput = {};
    if(name) {
        const findOrder = await _validateDuplicateSchoolFacility(name, school_id)

        if(findOrder) {
            throw new HttpError('School Facility name has been taken!', 400)
        }

        updateData.name = name
    }

    return updateSchoolFacility({
        ...updateData,
        updated_by: user_id,
    }, {
        id: school_facility_id
    })
}

async function deleteSchoolFacility(id: number, user_id: string): Promise<any> {
    const selectedSchoolFacility = await findSchoolFacility({
        id: Number(id)
    });

    if(!selectedSchoolFacility) {
        throw new HttpError('School Facility not found', 400)
    }

    return deleteSchoolFacilityModel(Number(id))
}

async function _validateDuplicateSchoolFacility(name: string, school_id: string): Promise<any> {
    return findSchoolFacility({
        name: {
            equals: name,
            mode: 'insensitive'
        },
        school_id
    })
}

const schoolFacilityService = {
    getList,
    getSchoolFacilityDetail,
    create,
    update,
    deleteSchoolFacility,
    findById,
}

export default schoolFacilityService