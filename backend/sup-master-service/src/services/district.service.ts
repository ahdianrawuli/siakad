import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils"
import { GetListSchema } from "../validations/district.schema"
import { districtWhereInput } from "../types/prisma.types"
import { getAllDistricts, findDistrict, findDistricts } from "../models/district.model"

async function getList(params: GetListSchema): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: districtWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        })
    };

    let [count, districts] = await getAllDistricts(where, qSort, pagination)

     const items = (districts || []).map((district) => ({ ...district }));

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
    return findDistrict({
        id: id
    })
}

async function byCityId(city_id: string): Promise<any> {
    return findDistricts({
        city_id: city_id
    })
}

const villageService = {
    getList,
    detail,
    byCityId
}

export default villageService