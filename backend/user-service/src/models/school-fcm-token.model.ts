import { PrismaClient } from "../generated/client";
const prisma = new PrismaClient();

import {
    SchoolFcmTokenWhereInput,
    SchoolFcmTokenWhereUniqueInput,
    SchoolFcmTokenUncheckedCreateInput,
    SchoolFcmTokenUpdateInput,
    SchoolFcmTokenInclude
} from '../types/prisma.types'

async function upsertSchoolFcmToken(
    condition: SchoolFcmTokenWhereUniqueInput,
    createPayload: SchoolFcmTokenUncheckedCreateInput,
    updatePayload: SchoolFcmTokenUpdateInput
) {
    return prisma.schoolFcmToken.upsert({
        where: condition,
        create: createPayload,
        update: updatePayload,
    });
}

async function findFcmTokenWithCondition(
    condition: SchoolFcmTokenWhereInput,
    include: SchoolFcmTokenInclude
) {
    return prisma.schoolFcmToken.findMany({
        where: condition,
        include
    })
}

export default {
    upsertSchoolFcmToken,
    findFcmTokenWithCondition
}