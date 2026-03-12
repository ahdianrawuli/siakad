import prisma from '../utils/prisma.utils'
import { OldDataDeletedUncheckedCreateInput } from '../types/prisma.types'

async function create(payload: OldDataDeletedUncheckedCreateInput) {
    return prisma.old_data_deleted.create({
        data: payload
    })
}

export default {
    create
}