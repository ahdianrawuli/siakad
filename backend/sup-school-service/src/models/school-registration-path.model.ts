import {
    SchoolRegistrationPathWhereInput,
    SchoolRegistrationPathInclude, 
    SchoolRegistrationPathWhereUniqueInput,
    SchoolRegistrationPathUncheckedCreateInput,
    SchoolRegistrationPathUncheckedUpdateInput,
    SchoolRegistrationPathOrderByWithRelationInput,
} from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

async function findSchoolRegistrationPathsWithCondition(condition: SchoolRegistrationPathWhereInput, order: SchoolRegistrationPathOrderByWithRelationInput, include?: SchoolRegistrationPathInclude): Promise<any[]> {
    return prisma.school_registration_path.findMany({
        where: condition,
        include,
        orderBy: order,
    })
}

async function findSchoolRegistrationPath(condition: SchoolRegistrationPathWhereInput, include?: SchoolRegistrationPathInclude): Promise<any | null> {
    return prisma.school_registration_path.findFirst({
        where: condition,
        include,
    })
}

async function findAllSchoolRegistrationPath(): Promise<any | null> {
    return prisma.school_registration_path.findMany();
}

async function createSchoolRegistrationPath(payload: SchoolRegistrationPathUncheckedCreateInput) {
    return prisma.school_registration_path.create({
        data: payload
    })
}

async function updateSchoolRegistrationPath(payload: SchoolRegistrationPathUncheckedUpdateInput, condition: SchoolRegistrationPathWhereUniqueInput) {
    return prisma.school_registration_path.updateMany({
        where: condition,
        data: payload
    })
}

const SchoolRegistrationPathModel = {
    findSchoolRegistrationPathsWithCondition,
    findSchoolRegistrationPath,
    findAllSchoolRegistrationPath,
    createSchoolRegistrationPath,
    updateSchoolRegistrationPath,
}

export default SchoolRegistrationPathModel;