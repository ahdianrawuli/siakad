import HttpError from "../utils/error-handler.utils"

import {
    GetListSchema,
    DetailSchema,
    UpdateSchema,
} from "../validations/position.schema";

import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils";

import {
    findPositionsWithCondition,
    createPosition,
    findPosition,
    updatePosition,
} from "../models/position.model";
import { findSchool } from "../models/school.model";
import { countStaffByCondition } from "../models/staff.model"

import { PositionWhereInput, PositionOrderByWithRelationInput, PositionUpdateUncheckedInput } from "../types/prisma.types";

async function getList(params: GetListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort, 'position')

    const where: PositionWhereInput = {
        ...(school_id && {
            school_id: school_id
        }),
        ...(search && {
            code: {
                contains: search,
                mode: 'insensitive',
            },
        }),
    };

    let [count, positions] = await findPositionsWithCondition(where, qSort, pagination)
    const items = await Promise.all(
        (positions || []).map(async (row: any) => {
            const getStaffPositionCount = await countStaffByCondition({
                school_id,
                position_id: row.id
            })

            return {
                ...row,
                staff_count: getStaffPositionCount,
            }
        })
    );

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

async function create(payload: any, user_data: any): Promise<any> {
    const school = await findSchool({
        id: user_data.school_id
    });

    if (!school) {
        throw new HttpError('School not found', 400)
    }

    const position = await createPosition({
        position: payload.position,
        school_id: user_data?.school_id || "",
    });

    return position;
}

async function detail(id: number): Promise<any> {
    const selectedPosition = await findPosition({
        id: id
    });

    if (!selectedPosition) {
        throw new HttpError('Position not found', 400)
    }

    return selectedPosition
}

async function update(id: number, payload: UpdateSchema): Promise<any> {
    const selectedPosition = await findPosition({
        id: id
    });

    if (!selectedPosition) {
        throw new HttpError('Position not found', 400)
    }

    return await updatePosition(
        {
            ...payload,
        },
        {
            id: id
        }
    )
}


const positionService = {
    getList,
    create,
    detail,
    update,
}

export default positionService;