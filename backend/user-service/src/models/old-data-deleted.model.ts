import prisma from '../utils/prisma.utils'
import { OldDataDeletedUncheckedCreateInput } from '../types/prisma.types'

async function create(payload: OldDataDeletedUncheckedCreateInput) {
    return prisma.oldDataDeleted.create({
        data: payload
    })
}

export default {
    create
}