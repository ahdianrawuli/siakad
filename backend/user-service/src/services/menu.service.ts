import { CreateSchema, GetListSchema, GetMenuPermissionsListsSchema } from "../validations/menu.schema"

import { createMenu, findMenu, findMenus, findMenusWithCondition, updateMenu, findMenusWithPermission } from "../models/menu.model"
import { findUser } from "../models/user.model"
import { findRole } from "../models/role.model"
import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils"
import { MenuWhereInput } from "../types/prisma.types"
import { userStatuses } from "../utils/mapping.utils"
import HttpError from "../utils/error-handler.utils"
import moment from "moment"

async function getList(params: GetListSchema): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        status,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: MenuWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        ...(status && { status: Number(status) }),
    };

    let [count, menus] = await findMenusWithCondition(where, qSort, pagination)

    const result = await Promise.all(
        menus.map(async (menu: any) => {
            let parent_name = null;

            if (menu.parent_id) {
                const parent = await findMenu({
                    parent_id: menu.parent_id,
                })
                parent_name = parent?.name
            }

            return {
                ...menu,
                parent_name: parent_name,
            }
        })
    )

    const items = (result || []).map((menu) => ({
        ...menu,
        created_by: Number(menu.created_by), // If it's BigInt, just cast it
        status: userStatuses(Number(menu.status)),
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

async function getListAll(params: GetMenuPermissionsListsSchema, user_data: any): Promise<any> {
    const {
        role_id
    } = params

    const role = await findRole({
        id: Number(role_id),
        school_id: user_data?.school_id
    })

    if (!role) {
        throw new HttpError('Role Not Found!', 400)
    }

    const parentMenus = await findMenus({
        parent_id: null
    })

    if (parentMenus && parentMenus.length > 0) {
        const result = await Promise.all(
            parentMenus.map(async (parentMenu: any) => {
                const child = await findMenusWithPermission(
                    { parent_id: parentMenu.id },
                    Number(role_id)
                )

                const formattedChild = child.map((c: any) => ({
                    ...c,
                    permission: c.permission.length > 0 ? c.permission : null
                }));

                return {
                    parent_name: parentMenu.name,
                    child: formattedChild
                };
            })
        )

        return result
    }

    return null
}


async function create(payload: CreateSchema, user_id: string): Promise<any> {
    const {
        parent_id,
        title,
        order,
    } = payload

    const parentId = Number(parent_id)
    const menuOrder = Number(order)
    const findOrder = await _validateDuplicateMenu(parentId, menuOrder, title);

    if (findOrder) {
        throw new HttpError('Menu title and position has been taken!', 400)
    }

    const alias = title.toLowerCase()

    return createMenu({
        name: title,
        alias,
        parent_id: parentId > 0 ? parentId : null,
        order: order || 1,
        status: 1,
        created_by: user_id,
    })
}

async function update(payload: CreateSchema, menu_id: number, user_id: string): Promise<any> {
    const {
        parent_id,
        title,
        order,
    } = payload

    const parentId = Number(parent_id)
    const menuOrder = Number(order)
    const findOrder = await _validateDuplicateMenu(parentId, menuOrder, title);

    if (findOrder) {
        throw new HttpError('Menu title and position has been taken!', 400)
    }

    return updateMenu({
        name: title,
        parent_id: parentId > 0 ? parentId : null,
        order: order || 1,
        status: 1,
        updated_by: user_id,
    }, {
        id: menu_id
    })
}

async function deleteMenu(id: number, user_id: string): Promise<any> {
    const selectedMenu = await findMenu({
        id: Number(id)
    });

    if (!selectedMenu) {
        throw new HttpError('Menu not found', 400)
    }

    return updateMenu({
        deleted_at: moment().format(),
        deleted_by: user_id,
    }, {
        id: Number(id)
    })
}

async function _validateDuplicateMenu(parent_id: number, order: number, title: string): Promise<any> {
    return findMenu({
        OR: [
            {
                parent_id,
                order: order || 1,
            },
            {
                parent_id,
                name: title,
            }
        ]
    })
}

const menuService = {
    getList,
    getListAll,
    create,
    update,
    deleteMenu,
}

export default menuService