import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils"
import { GetListSchema } from "../validations/province.schema"
import { provinceWhereInput } from "../types/prisma.types"
import { getAllProvinces, findProvince } from "../models/province.model"

async function getList(params: GetListSchema): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: provinceWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        })
    };

    let [count, provinces] = await getAllProvinces(where, qSort, pagination)

     const items = (provinces || []).map((province) => ({ ...province }));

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
    return findProvince({
        id: id
    })
}

const provinceService = {
    getList,
    detail
}

export default provinceService