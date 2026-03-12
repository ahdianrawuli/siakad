import { CreateSchema, GetListSchema, UpdateSchema } from "../validations/ppdb.schema"

import {
    createPpdb,
    deletePpdbModel,
    findPpdb,
    findPpdbsWithCondition,
    updatePpdb,
    updatePpdbMany,
    findPpdbPeriod,
    createPpdbPeriod,
    updatePpdbPeriod,
} from "../models/ppdb.model"
import { findSchool } from "../models/school.model";
import { generateOrderBy, generatePagination, generateTotalPage, validatePhoneNumber } from "../utils/general.utils"
import { PpdbInclude, PpdbUncheckedUpdateInput, PpdbWhereInput, PpdbPeriodUncheckedUpdateInput } from "../types/prisma.types"
import { getActivePpdbPeriod, validatePeriodsOverlap } from "../utils/ppdb.utils"
import HttpError from "../utils/error-handler.utils"
import { CreateUserPayload } from "../types/app.types"
import apiClient from "../utils/api-client.utils"
import moment from "moment"
import { PpdbStatus } from "../generated/client"

async function getList(params: GetListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        academic_year
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: PpdbWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        ...(academic_year && {
            academic_year,
        }),
        school_id,
    };

    let [count, ppdbs] = await findPpdbsWithCondition(where, qSort, pagination)

    const items = (ppdbs || []).map((ppdb) => ({
        ...ppdb,
        created_by: ppdb.created_by,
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

async function getPpdbDetail(id: string): Promise<any> {
    const selectedPpdb = await findPpdb({
        id
    });

    if (!selectedPpdb) {
        throw new HttpError('PPDB not found', 400)
    }

    const periods = selectedPpdb?.periods ?? []
    let roundInfo = getActivePpdbPeriod(periods)

    return {
        ...selectedPpdb,
        in_period: roundInfo
    }
}

async function getPpdbBySchoolId(school_id: string): Promise<any> {
    const school = await findSchool({
        id: school_id
    });

    if (!school) {
        throw new HttpError('School not found', 400)
    }

    const activeAcademicYear = school?.school_config?.active_ppdb_academic_year
    const ppdbInfo = await findPpdb({
        school_id: school_id,
        academic_year: activeAcademicYear.trim()
    })

    if (!ppdbInfo) {
        throw new HttpError('PPDB not found', 400)
    }

    const periods = ppdbInfo?.periods ?? []
    let roundInfo = getActivePpdbPeriod(periods)

    return {
        ...ppdbInfo,
        in_period: roundInfo
    }
}

async function findActiveBySchoolId(school_id: string): Promise<any> {
    return findPpdb({
        school_id,
        status: PpdbStatus.ACTIVE,
    })
}

async function findById(ppdb_id: string): Promise<any> {
    return findPpdb({
        id: ppdb_id
    })
}

async function create(payload: CreateSchema, user_id: string): Promise<any> {
    const {
        school_id,
        academic_year,
        periods,
    } = payload

    const findDuplicate = await _validateDuplicatePpdb(academic_year, school_id);

    if (findDuplicate) {
        throw new HttpError(`PPDB dengan tahun ajaran ${academic_year} sudah ada. Periksa kembali data anda.`, 400)
    }

    validatePeriodsOverlap(periods)

    const ppdb = await createPpdb({
        school_id: payload?.school_id,
        academic_year: payload?.academic_year,
        created_by: user_id,
    })

    if (!ppdb) {
        throw new HttpError('Something went wrong!', 500)
    }

    const periodSaved = await Promise.all(
        periods.map((item) =>
            createPpdbPeriod({
                ppdb_id: ppdb?.id,
                name: item?.name,
                price: String(item?.price),
                start_period: item?.start_period,
                end_period: item?.end_period,
                admission_test: item?.admission_test
            })
        )
    )

    return {
        ...ppdb,
        periods: periodSaved
    }
}

async function update(payload: UpdateSchema, ppdb_id: string, user_data: any): Promise<any> {
    const {
        academic_year,
        periods,
    } = payload

    const {
        user_id,
        school_id,
    } = user_data

    const checkPpdb = await findPpdb({
        id: ppdb_id
    })

    if (!checkPpdb) {
        throw new HttpError('PPDB not found', 400)
    }

    validatePeriodsOverlap(periods)

    if (checkPpdb?.academic_year !== academic_year) {
        const findOrder = await _validateDuplicatePpdb(academic_year || "", school_id, ppdb_id)

        if (findOrder) {
            throw new HttpError('PPDB dengan tahun ajaran tersebut telah ada. Periksa kembali data anda!', 400)
        }
    }

    let periodSaved = {}
    if (periods) {
        periodSaved = await Promise.all(
            periods.map((period) => {
                const payload = {
                    ppdb_id: checkPpdb?.id,
                    name: period.name,
                    start_period: period.start_period,
                    end_period: period.end_period,
                    price: String(period.price),
                    admission_test: period.admission_test
                }

                return period.id
                    ? updatePpdbPeriod(payload, { id: period.id })
                    : createPpdbPeriod(payload)
            })
        )
    }

    await updatePpdb({
        updated_at: moment().toISOString(),
        updated_by: user_id,
    }, {
        id: checkPpdb?.id
    })

    let roundInfo = getActivePpdbPeriod(periods)

    return {
        ...checkPpdb,
        periods: periodSaved,
        in_period: roundInfo
    }
}

async function deletePpdb(id: string, user_id: string): Promise<any> {
    const selectedPpdb = await findPpdb({
        id
    });

    if (!selectedPpdb) {
        throw new HttpError('PPDB tidak ditemukan', 400)
    }

    return deletePpdbModel(id)
}

async function _validateDuplicatePpdb(academic_year: string, school_id: string, ppdb_id?: string): Promise<any> {
    return findPpdb({
        academic_year,
        school_id,
        ...(ppdb_id && {
            id: {
                not: ppdb_id
            }
        })
    })
}

async function _getPpdbInfo(ppdb_id: string): Promise<any> {
    const ppdbInfo = await getPpdbDetail(ppdb_id)

    if (!ppdbInfo) throw new HttpError('Invalid selected PPDB', 400)

    const periods = ppdbInfo?.periods ?? []
    let roundInfo = getActivePpdbPeriod(periods)

    return {
        ...ppdbInfo,
        round: roundInfo
    }
}

async function setActivePpdb(ppdb_id: string, school_id: string): Promise<any> {
    const ppdbInfo = await getPpdbDetail(ppdb_id)

    if (!ppdbInfo) throw new HttpError('Invalid selected PPDB', 400)

    console.log('SCHOOL ID : ', school_id)
    const where: PpdbWhereInput = {
        school_id: school_id,
        status: PpdbStatus.ACTIVE
    }
    await updatePpdbMany({
        status: PpdbStatus.ENDED
    }, where)

    await updatePpdb({
        status: PpdbStatus.ACTIVE
    }, {
        id: ppdb_id
    })

    return ppdbInfo
}

const ppdbService = {
    getList,
    getPpdbDetail,
    getPpdbBySchoolId,
    create,
    update,
    deletePpdb,
    findById,
    findActiveBySchoolId,
    setActivePpdb
}

export default ppdbService