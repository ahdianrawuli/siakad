import prisma from '../utils/prisma.utils'

import {
    StudentEntranceExamUncheckedCreateInput
} from "../types/prisma.types"

async function createStudentEntranceExam(payload: StudentEntranceExamUncheckedCreateInput) {
    return prisma.studentEntranceExam.create({
        data: payload
    })
}

export {
    createStudentEntranceExam
}