import prisma from '../utils/prisma.utils'
import {
    StudentGuardianWhereUniqueInput,
    StudentGuardianInclude
} from '../types/prisma.types'

async function findGuardianWithCondition(condition: StudentGuardianWhereUniqueInput, include?: StudentGuardianInclude): Promise<any> {
    return prisma.studentGuardian.findFirst({
        where: condition,
        include,
    })
}

export {
    findGuardianWithCondition
}