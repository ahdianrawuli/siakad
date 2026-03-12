import { ActivationSchema, CreateSchema, GetListSchema, SetPermissionSchema, UpdateSchema } from "../validations/role.schema"

import { createRole, findRole, findRolesWithCondition, updateRole } from "../models/role.model"
import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils"
import { RolePermissionCreateManyInput, RoleUncheckedUpdateInput, RoleWhereInput } from "../types/prisma.types"
import { roleStatuses, userStatuses } from "../utils/mapping.utils"
import HttpError from "../utils/error-handler.utils"
import moment from "moment"
import { NullableString, NullishString } from "../types/app.types"
import { createMany, deleteMany } from "../models/permission.model"
import { findMenu } from "../models/menu.model"

async function getList(params: GetListSchema, school_id: NullableString): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        status,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: RoleWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        ...(status && { status: Number(status) }),
        school_id,
    };

    let [count, roles] = await findRolesWithCondition(where, qSort, pagination)

    const items = (roles || []).map((role) => ({
        ...role,
        created_by: role.created_by,
        status: roleStatuses(Number(role.status)),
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

async function findById(role_id: number): Promise<any> {
    return findRole({
        id: role_id
    })
}

async function detail(id: any, user_data: any): Promise<any> {
    const role = await findById(Number(id))
    if (!role) throw new HttpError('Role not found', 400)

    return role
}

async function create(payload: CreateSchema, user_id: string): Promise<any> {
    const {
        name,
        school_id,
    } = payload

    const findOrder = await _validateDuplicateMenu(name, school_id);

    if (findOrder) {
        throw new HttpError('Role name has been taken!', 400)
    }

    return createRole({
        name,
        school_id,
        status: 1,
        created_by: user_id,
    })
}

async function update(payload: UpdateSchema, role_id: number, user_data: any): Promise<any> {
    const {
        name,
        status,
    } = payload

    const {
        user_id,
        school_id,
    } = user_data

    let updateData: RoleUncheckedUpdateInput = {};
    if (name) {
        const findOrder = await _validateDuplicateMenu(name, school_id)

        if (findOrder) {
            throw new HttpError('Role name has been taken!', 400)
        }

        updateData.name = name
    }

    if (status !== undefined) {
        updateData.status = Number(status)
    }

    return updateRole({
        ...updateData,
        updated_by: user_id,
    }, {
        id: role_id
    })
}

async function activation(params: ActivationSchema, user_id: string): Promise<any> {
    const {
        id,
        action,
    } = params

    return updateRole({
        status: action === 'activate' ? 1 : 0,
        updated_by: user_id,
    }, {
        id: Number(id)
    })
}

async function deleteRole(id: number, user_id: string): Promise<any> {
    const selectedMenu = await findRole({
        id: Number(id)
    });

    if (!selectedMenu) {
        throw new HttpError('Role not found', 400)
    }

    return updateRole({
        deleted_at: moment().format(),
        deleted_by: user_id,
    }, {
        id: Number(id)
    })
}

async function setPermission(payload: SetPermissionSchema, role_id: number, user_data: any): Promise<any> {
    const {
        user_id,
        school_id
    } = user_data

    const selectedRole = await findRole({
        id: role_id
    })

    if (!selectedRole) throw new HttpError('Selected role not found', 400)

    let permissionInput: RolePermissionCreateManyInput[] = []
    const permissions = payload.permission
    for (const permission of permissions) {
        const selectedMenu = await findMenu({
            id: permission.menu_id
        })


        if (!selectedMenu) throw new HttpError('Invalid selected menu', 400)

        permissionInput.push({
            role_id,
            menu_id: permission.menu_id,
            action: permission.action,
            created_by: user_id,
        })
    }

    if (permissionInput.length > 0) {
        await Promise.all([
            deleteMany({
                role_id
            }),
            createMany(permissionInput)
        ])
    }

    return null
}

async function _validateDuplicateMenu(name: string, school_id: NullishString): Promise<any> {
    return findRole({
        name: {
            equals: name,
            mode: 'insensitive'
        },
        school_id
    })
}

const roleService = {
    getList,
    detail,
    create,
    update,
    activation,
    deleteRole,
    setPermission,
    findById,
}

export default roleService