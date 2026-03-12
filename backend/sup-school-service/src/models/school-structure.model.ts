import { SchoolStructureUncheckedCreateInput, SchoolStructureUncheckedUpdateInput, SchoolStructureWhereUniqueInput } from "../types/prisma.types";
import prisma from "../utils/prisma.utils";

async function store(payload: SchoolStructureUncheckedCreateInput) {
    return prisma.school_structure.create({
        data: payload
    })
}

async function update(payload: SchoolStructureUncheckedUpdateInput, condition: SchoolStructureWhereUniqueInput) {
    return prisma.school_structure.update({
        where: condition,
        data: payload,
    })
}

async function truncateBySchoolId(school_id: string) {
    return prisma.school_structure.deleteMany({
        where: {
            school_id
        },
    })
}

async function retrieveBySchoolId(school_id: string) {
    return prisma.school_structure.findMany({
        where: {
            school_id
        },
        include: {
            teacher: {
                select: {
                    id: true,
                    nip: true,
                    full_name: true,
                    picture: true,
                }
            },
            staff: {
                select: {
                    id: true,
                    nip: true,
                    name: true,
                }
            }
        }
    })
}

export {
    store,
    update,
    truncateBySchoolId,
    retrieveBySchoolId,
}