import prisma from '../utils/prisma.utils'

import {
    VirtualAccountWhereInput,
    VirtualAccountWhereUniqueInput,
    VirtualAccountInclude,
    VirtualAccountUncheckedCreateInput,
    VirtualAccountUncheckedUpdateInput
} from '../types/prisma.types';

async function createVirtualAccount(payload: VirtualAccountUncheckedCreateInput) {
    return prisma.virtual_account.create({
        data: payload
    })
}

async function findVirtualAccount(condition: VirtualAccountWhereInput, include?: VirtualAccountInclude): Promise<any> {
    return prisma.virtual_account.findFirst({
        where: condition,
        orderBy: {
            id: 'desc'
        },
        include
    })
}

async function updateVirtualAccount(payload: VirtualAccountUncheckedUpdateInput, condition: VirtualAccountWhereUniqueInput) {
    return prisma.virtual_account.update({
        where: condition,
        data: payload
    })
}

export default {
    createVirtualAccount,
    findVirtualAccount,
    updateVirtualAccount
}