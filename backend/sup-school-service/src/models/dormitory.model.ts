import { DormitoryInclude, DormitoryOrderByWithRelationInput, DormitoryRoomInclude, DormitoryRoomSelect, DormitoryRoomStudentSelect, DormitoryRoomStudentUncheckedCreateInput, DormitoryRoomStudentUncheckedUpdateInput, DormitoryRoomStudentWhereUniqueInput, DormitoryRoomUncheckedCreateInput, DormitoryRoomUncheckedUpdateInput, DormitoryRoomWhereInput, DormitoryRoomWhereUniqueInput, DormitorySelect, DormitoryUncheckedCreateInput, DormitoryUncheckedUpdateInput, DormitoryUnitInclude, DormitoryUnitOrderByWithRelationInput, DormitoryUnitSelect, DormitoryUnitUncheckedCreateInput, DormitoryUnitUncheckedUpdateInput, DormitoryUnitWhereInput, DormitoryUnitWhereUniqueInput, DormitoryWhereInput, DormitoryWhereUniqueInput } from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

class DormitoryModel {
    async findDormitorysWithCondition(condition: DormitoryWhereInput, order: DormitoryOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
        return await Promise.all([
            prisma.dormitories.count({
                where: condition
            }),
            prisma.dormitories.findMany({
                omit: {
                    dormitory_unit_id: true,
                    dormitory_teacher_id: true,
                },
                where: condition,
                take: pagination.take,
                skip: pagination.skip,
                orderBy: order,
                include: {
                    dormitory_unit: {
                        select: {
                            id: true,
                            name: true,
                        }
                    },
                    dormitory_teacher: {
                        select: {
                            id: true,
                            full_name: true,
                            nip: true,
                        }
                    }
                }
            })
        ])
    }

    async findDormitory(condition: DormitoryWhereInput, include?: DormitoryInclude): Promise<any> {
        return prisma.dormitories.findFirst({
            where: condition,
            include,
        })
    }

    async createDormitory(payload: DormitoryUncheckedCreateInput) {
        return prisma.dormitories.create({
            data: payload
        })
    }

    async updateDormitory(payload: DormitoryUncheckedUpdateInput, condition: DormitoryWhereUniqueInput, select?: DormitorySelect) {
        return prisma.dormitories.update({
            where: condition,
            data: payload,
            select
        })
    }

    async deleteDormitoryModel(id: string) {
        return prisma.dormitories.delete({
            where: {
                id
            }
        })
    }

    async countDormitoryByCondition(condition: DormitoryWhereInput): Promise<any> {
        return prisma.dormitories.count({
            where: condition,
        })
    }

    async findDormitoryRoom(condition: DormitoryRoomWhereInput, include?: DormitoryRoomInclude): Promise<any> {
        return prisma.dormitory_rooms.findFirst({
            where: condition,
            include,
        })
    }

    async createDormitoryRoom(payload: DormitoryRoomUncheckedCreateInput) {
        return prisma.dormitory_rooms.create({
            data: payload
        })
    }

    async updateDormitoryRoom(payload: DormitoryRoomUncheckedUpdateInput, condition: DormitoryRoomWhereUniqueInput, select?: DormitoryRoomSelect) {
        return prisma.dormitory_rooms.update({
            where: condition,
            data: payload,
            select
        })
    }

    async findDormitoryRoomStudentByStudentId(student_id: string) {
        return prisma.dormitory_room_students.findFirst({
            where: {
                student_id
            }
        })
    }

    async addDormitoryRoomStudent(payload: DormitoryRoomStudentUncheckedCreateInput) {
        return prisma.dormitory_room_students.create({
            data: payload
        })
    }

    async updateDormitoryRoomStudent(payload: DormitoryRoomStudentUncheckedUpdateInput, condition: DormitoryRoomStudentWhereUniqueInput, select?: DormitoryRoomStudentSelect) {
        return prisma.dormitory_room_students.update({
            where: condition,
            data: payload,
            select
        })
    }

    async transferDormitoryRoomStudentByStudentId(student_id: string, new_dormitory_room_id: string, student_info: {
        student_id: string,
        student_name: string,
        student_class: string,
        student_nisn: string,
        student_nis: string,
    }) {
        return prisma.dormitory_room_students.upsert({
            where: {
                student_id
            },
            create: {
                dormitory_room_id: new_dormitory_room_id,
                ...student_info
            },
            update: {
                dormitory_room_id: new_dormitory_room_id
            }
        })
    }

    async findDormitoryUnitWithCondition(condition: DormitoryUnitWhereInput, order: DormitoryUnitOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
        return await Promise.all([
            prisma.dormitory_units.count({
                where: condition
            }),
            prisma.dormitory_units.findMany({
                where: condition,
                take: pagination.take,
                skip: pagination.skip,
                orderBy: order,
            })
        ])
    }

    async findDormitoryUnit(condition: DormitoryUnitWhereInput, include?: DormitoryUnitInclude): Promise<any> {
        return prisma.dormitory_units.findFirst({
            where: condition,
            include,
        })
    }

    async createDormitoryUnit(payload: DormitoryUnitUncheckedCreateInput) {
        return prisma.dormitory_units.create({
            data: payload
        })
    }

    async updateDormitoryUnit(payload: DormitoryUnitUncheckedUpdateInput, condition: DormitoryUnitWhereUniqueInput, select?: DormitoryUnitSelect) {
        return prisma.dormitory_units.update({
            where: condition,
            data: payload,
            select
        })
    }

    async deleteDormitoryUnitById(id: string) {
        return prisma.dormitory_units.delete({
            where: {
                id
            },
        })
    }
}

export default new DormitoryModel()