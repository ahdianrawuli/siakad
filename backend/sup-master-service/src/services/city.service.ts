import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils"
import { GetListSchema } from "../validations/city.schema"
import { cityWhereInput } from "../types/prisma.types"
import { getAllCities, findCity, findCities } from "../models/city.model"

async function getList(params: GetListSchema): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: cityWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        })
    };

    let [count, cities] = await getAllCities(where, qSort, pagination)

     const items = (cities || []).map((city) => ({ ...city }));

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
    return findCity({
        id: id
    })
}

async function byProvinceId(province_id: string): Promise<any> {
    return findCities({
        province_id: province_id
    })
}

const cityService = {
    getList,
    detail,
    byProvinceId
}

export default cityService