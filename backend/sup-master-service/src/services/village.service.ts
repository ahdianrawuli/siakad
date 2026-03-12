import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils"
import { GetListSchema } from "../validations/village.schema"
import { villageWhereInput } from "../types/prisma.types"
import { getAllVillages, findVillage, findVillages } from "../models/village.model"

async function getList(params: GetListSchema): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: villageWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        })
    };

    let [count, villages] = await getAllVillages(where, qSort, pagination)

    const items = (villages || []).map((village) => ({ ...village }));

    return {
        item: items,
        meta: {
            page: Number(pagination.page),
            limit: Number(pagination.take),
            total_page: generateTotalPage(count, Number(limit) || 10),
            total_items: count,
        }
    }
}

async function detail(id: string): Promise<any> {
    return findVillage({
        id: id
    })
}

async function byDistrictId(district_id: string): Promise<any> {
    return findVillages({
        district_id: district_id
    })
}

const villageService = {
    getList,
    detail,
    byDistrictId
}

export default villageService