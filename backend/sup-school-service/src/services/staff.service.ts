import { CreateSchema, GetListSchema, UpdateSchema } from "../validations/staff.schema"

import { createStaff, findStaff, findStaffsWithCondition, updateStaff, deletedStaff } from "../models/staff.model"
import { generateOrderBy, generatePagination, generateTotalPage, validatePhoneNumber, parseEnumFilter } from "../utils/general.utils"
import { mappingUsers } from "../utils/mapping.utils"
import { StaffUncheckedUpdateInput, StaffUpdateInput, StaffWhereInput } from "../types/prisma.types"
import HttpError from "../utils/error-handler.utils"
import { CreateUserPayload } from "../types/app.types"
import { Gender, StaffStatus } from "../generated/client"
import apiClient from "../utils/api-client.utils"
import { uploadImage } from "./api-client/master.client"
import moment from "moment"
import OldDataDeletedModel from "../models/old-data-deleted.model"

async function getList(params: GetListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        status,
        gender,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: StaffWhereInput = {
        ...(parseEnumFilter(gender, Gender, 'gender') ?? {}),
        ...(parseEnumFilter(status, StaffStatus, 'status') ?? {}),
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        ...(status && { status: status as StaffStatus }),
        school_id,
    };

    const usersMapping = await mappingUsers(school_id);
    let [count, staffs] = await findStaffsWithCondition(where, qSort, pagination)

    const items = (staffs || []).map((staff) => ({
        ...staff,
        created_by: staff.created_by,
        role: usersMapping?.[staff?.id]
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

async function getStaffDetail(id: string, user_id: string): Promise<any> {
    const selectedStaff = await findStaff({
        id: id
    }, {
        position: {
            select: {
                position: true
            }
        }
    });

    if (!selectedStaff) {
        throw new HttpError('Staff not found', 400)
    }

    return selectedStaff
}

async function findById(staff_id: string): Promise<any> {
    return findStaff({
        id: staff_id
    })
}

async function create(payload: CreateSchema, user_id: string): Promise<any> {
    const {
        name,
        school_id,
    } = payload

    const validPhone = await validatePhoneNumber(payload.phone_number)
    const findOrder = await _validateDuplicateStaff(name, school_id);

    if (findOrder) {
        throw new HttpError('Staff name has been taken!', 400)
    }

    let picture = "";
    if (payload?.picture) {
        const uploadProfile = await uploadImage(payload.picture, "profile/staff")

        picture = uploadProfile?.url || "";
    }

    const staff = await createStaff({
        name,
        school_id,
        code: 'xxx', //TODO: How to implement nomor karyawan? be aware to exisitng nomor karyawan
        nip: payload?.nip,
        position_id: payload.position_id,
        dob: moment(payload.dob).toDate(),
        gender: payload.gender as Gender,
        address: payload.address,
        email: payload.email,
        phone_number: validPhone,
        picture: picture,
        sk_no: payload?.sk_no,
        status: StaffStatus.ACTIVE,
        join_date: payload?.join_date ? moment(payload.join_date).toDate() : null,
        created_by: user_id,
    })

    const userPayload: CreateUserPayload = {
        email: payload.email,
        phone_number: validPhone,
        name: payload.name,
        entity: 'STAFF',
        entity_id: staff.id,
        role_id: payload?.role_id,
        school_id: school_id,
    }

    await apiClient({
        method: 'POST',
        url: process.env.USER_SERVICE_HOST + `/internal/user/register`,
        payload: {
            user: userPayload,
            additional: {
                template_code: "WA_STAFF_CREATE",
            }
        }
    })

    return staff
}

async function update(payload: UpdateSchema, staff_id: string, user_data: any): Promise<any> {
    const {
        name,
        dob,
        join_date,
    } = payload

    const {
        user_id,
        school_id,
    } = user_data

    let updateData: any = {
        ...payload
    };

    if (name) {
        const findStaff = await _validateDuplicateStaff(name, school_id)

        if (findStaff && findStaff?.name !== payload?.name) {
            throw new HttpError('Staff name has been taken!', 400)
        }

        updateData.name = name
    }

    const staff = await findById(staff_id)
    if (staff) {
        if (payload?.role_id) {
            const updateUser = await apiClient({
                method: 'PUT',
                url: process.env.USER_SERVICE_HOST + `/internal/user/update/` + staff.id,
                payload: {
                    user_data: user_data,
                    data: {
                        role_id: Number(payload?.role_id)
                    }
                }
            })

            if (updateUser) delete updateData.role_id
        }

        if (payload?.picture && payload?.picture !== staff?.picture) {
            const uploadProfile = await uploadImage(payload.picture, "profile/staff")

            updateData.picture = uploadProfile?.url || "";
        }
    }

    if (dob) updateData.dob = moment(dob).toDate()
    if (join_date) updateData.join_date = moment(join_date).toDate()
    if (payload?.position_id) updateData.position = {
        connect: {
            id: payload?.position_id
        }
    }

    delete updateData.position_id
    return updateStaff({
        ...updateData,
        updated_by: user_id,
    }, {
        id: staff_id
    })
}

async function deleteStaff(id: string, user_id: string): Promise<any> {
    const selectedStaff = await findStaff({
        id: id
    });

    if (!selectedStaff) {
        throw new HttpError('Staff not found', 400)
    }

    const dataDeleted = {
        channel: 'STAFF',
        data: selectedStaff,
        deleted_by: user_id
    }

    const deletedUser = await apiClient({
        method: 'DELETE',
        url: process.env.USER_SERVICE_HOST + `/internal/user/delete/` + id,
        payload: {
            user_data: {
                user_id
            },
            data: {
                entity_id: id
            }
        }
    })

    await OldDataDeletedModel.create(dataDeleted)
    return deletedStaff({
        id: id
    })
}

async function _validateDuplicateStaff(name: string, school_id: string): Promise<any> {
    return findStaff({
        name: {
            equals: name,
            mode: 'insensitive'
        },
        school_id
    })
}

const staffService = {
    getList,
    getStaffDetail,
    create,
    update,
    deleteStaff,
    findById,
}

export default staffService