import prisma from '../utils/prisma.utils'
import {
    RegistrationApprovalUncheckedCreateInput,
    RegistrationApprovalWhereInput,
    RegistrationApprovalWhereUniqueInput,
    RegistrationApprovalUncheckedUpdateInput
} from '../types/prisma.types'

async function findRegistrationApprovalsWithCondition(condition: RegistrationApprovalWhereInput,): Promise<any> {
    return prisma.registrationApproval.findMany({
        where: condition,
    })
}

async function findRegistrationApproval(condition: RegistrationApprovalWhereInput): Promise<any> {
    return prisma.registrationApproval.findFirst({
        where: condition
    })
}

async function createRegistrationApproval(payload: RegistrationApprovalUncheckedCreateInput) {
    return prisma.registrationApproval.create({
        data: payload
    })
}

async function updateRegistrationApproval(payload: RegistrationApprovalUncheckedUpdateInput, condition: RegistrationApprovalWhereUniqueInput) {
    return prisma.registrationApproval.update({
        where: condition,
        data: payload
    })
}

export {
    findRegistrationApprovalsWithCondition,
    findRegistrationApproval,
    createRegistrationApproval,
    updateRegistrationApproval,
}