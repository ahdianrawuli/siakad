import moment from "moment";
import dormitoryModel from "../models/dormitory.model";
import { ServerErrorMessage, StudentNotFoundErrorMessage } from "../types/const/error.const";
import { DormitoryUnitWhereInput, DormitoryWhereInput } from "../types/prisma.types";
import HttpError from "../utils/error-handler.utils";
import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils";
import { AddDormitoryRoomStudentSchema, CreateDormitoryRoomSchema, CreateDormitorySchema, CreateDormitoryUnitSchema, GetListSchema, UpdateDormitoryRoomSchema, UpdateDormitorySchema, UpdateDormitoryUnitSchema } from "../validations/dormitory.schema";
import { getStudentByStudentId } from "./api-client/student.client";

class DormitoryService {
    async getList(params: GetListSchema, school_id: string): Promise<any> {
        const {
            page,
            limit,
            search,
            sort,
        } = params

        const pagination = generatePagination(page, limit)

        const qSort = generateOrderBy(sort)

        let where: DormitoryWhereInput = {
            ...(search && {
                OR: [
                    {
                        dormitory_unit: {
                            name: {
                                contains: search,
                                mode: 'insensitive',
                            }
                        }
                    },
                    {
                        dormitory_teacher: {
                            full_name: {
                                contains: search,
                                mode: 'insensitive',
                            }
                        },
                    }
                ]
            }),
            school_id,
        };

        let [count, dormitories] = await dormitoryModel.findDormitorysWithCondition(where, qSort, pagination)

        return {
            item: dormitories,
            meta: {
                page: Number(page),
                limit: Number(limit),
                total_page: generateTotalPage(count, Number(limit) || 10),
                total_items: count,
            }
        }
    }

    async getDormitoryDetail(id: string): Promise<any> {
        const selectedData = await dormitoryModel.findDormitory({
            id
        }, {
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
            },
            dormitory_rooms: {
                select: {
                    id: true,
                    name: true,
                    dormitory_room_students: {
                        omit: {
                            dormitory_room_id: true,
                        }
                    }
                }
            }
        });

        if (!selectedData) {
            throw new HttpError('Data Asrama tidak ditemukan', 400)
        }

        return selectedData
    }

    async create(payload: CreateDormitorySchema, user_data: any): Promise<any> {
        const {
            name,
            unit_id,
            teacher_id,
            rooms,
        } = payload

        const insert = await dormitoryModel.createDormitory({
            name,
            dormitory_unit_id: unit_id,
            dormitory_teacher_id: teacher_id,
            dormitory_rooms: {
                createMany: {
                    data: rooms
                }
            },
            school_id: user_data.school_id,
            created_by: user_data.user_id,
        })

        if (!insert) {
            throw new HttpError(ServerErrorMessage, 500)
        }

        return insert
    }

    async update(payload: UpdateDormitorySchema, dormitory_id: string, user_data: any): Promise<any> {
        const {
            name,
            unit_id,
            teacher_id,
        } = payload

        const {
            user_id,
        } = user_data

        return dormitoryModel.updateDormitory({
            name,
            dormitory_unit_id: unit_id,
            dormitory_teacher_id: teacher_id,
            updated_by: user_id,
        }, {
            id: dormitory_id
        })
    }

    async getDormitoryRoomDetail(id: string): Promise<any> {
        const selectedData = await dormitoryModel.findDormitoryRoom({
            id
        }, {
            dormitory: {
                select: {
                    id: true,
                    name: true,
                    dormitory_teacher: {
                        select: {
                            id: true,
                            full_name: true,
                            nip: true,
                        }
                    },
                    dormitory_unit: {
                        select: {
                            id: true,
                            name: true,
                        }
                    }
                }
            },
            dormitory_room_students: {
                omit: {
                    dormitory_room_id: true,
                }
            }
        });

        if (!selectedData) {
            throw new HttpError('Data Asrama tidak ditemukan', 400)
        }

        return selectedData
    }

    async createDormitoryRoom(payload: CreateDormitoryRoomSchema, user_data: any): Promise<any> {
        const {
            name,
            dormitory_id,
        } = payload

        const insert = await dormitoryModel.createDormitoryRoom({
            name,
            dormitory_id,
            created_by: user_data.user_id,
        })

        if (!insert) {
            throw new HttpError(ServerErrorMessage, 500)
        }

        return insert
    }

    async updateDormitoryRoom(payload: UpdateDormitoryRoomSchema, dormitory_room_id: string, user_data: any): Promise<any> {
        const {
            name,
            dormitory_id,
        } = payload

        const {
            user_id,
        } = user_data

        return dormitoryModel.updateDormitoryRoom({
            name,
            dormitory_id,
            updated_at: moment().toISOString(),
            updated_by: user_id,
        }, {
            id: dormitory_room_id
        })
    }

    async addDormitoryRoomStudent(payload: AddDormitoryRoomStudentSchema, user_data: any): Promise<any> {
        const {
            student_id,
            dormitory_room_id,
        } = payload

        const results = await Promise.allSettled(
            student_id.map(async (student: string) => {
                try {
                    const studentInfo = await this._getStudentInfo(student)
                    await dormitoryModel.transferDormitoryRoomStudentByStudentId(
                        student,
                        dormitory_room_id,
                        studentInfo
                    )
                    return { student, status: 'ok' }
                } catch (err) {
                    return { student, status: 'error', error: err }
                }
            })
        )

        return results
    }

    async getDormitoryUnitList(params: GetListSchema, school_id: string): Promise<any> {
        const {
            page,
            limit,
            search,
            sort,
        } = params

        const pagination = generatePagination(page, limit)

        const qSort = generateOrderBy(sort)

        let where: DormitoryUnitWhereInput = {
            ...(search && {
                name: {
                    contains: search,
                    mode: 'insensitive'
                }
            }),
            school_id,
        };

        let [count, dormitory_units] = await dormitoryModel.findDormitoryUnitWithCondition(where, qSort, pagination)

        return {
            item: dormitory_units,
            meta: {
                page: Number(page),
                limit: Number(limit),
                total_page: generateTotalPage(count, Number(limit) || 10),
                total_items: count,
            }
        }
    }

    async createDormitoryUnit(payload: CreateDormitoryUnitSchema, user_data: any): Promise<any> {
        const {
            name,
            school_id,
        } = payload

        const insert = await dormitoryModel.createDormitoryUnit({
            name,
            school_id,
            created_by: user_data.user_id,
        })

        if (!insert) {
            throw new HttpError(ServerErrorMessage, 500)
        }

        return insert
    }

    async updateDormitoryUnit(payload: UpdateDormitoryUnitSchema, dormitory_unit_id: string, user_data: any): Promise<any> {
        const {
            name,
        } = payload

        const {
            user_id,
        } = user_data

        return dormitoryModel.updateDormitoryUnit({
            name,
            updated_at: moment().toISOString(),
            updated_by: user_id,
        }, {
            id: dormitory_unit_id
        })
    }

    async deleteDormitoryUnit(dormitory_unit_id: string, user_data: any): Promise<any> {
        const {
            user_id,
        } = user_data

        const isUnitUsed = await dormitoryModel.findDormitory({
            dormitory_unit_id: dormitory_unit_id
        })

        if (isUnitUsed) {
            throw new HttpError('Asrama Unit ini masih digunakan', 400)
        }

        return dormitoryModel.deleteDormitoryUnitById(dormitory_unit_id)
    }

    async _getStudentInfo(student_id: string): Promise<any> {
        const studentInfo = await getStudentByStudentId(student_id)
        if (!studentInfo) throw new HttpError(StudentNotFoundErrorMessage, 400)

        return {
            student_id: studentInfo.id,
            student_name: studentInfo.name,
            student_class: studentInfo.student_class[0]?.class_name || null,
            student_nisn: studentInfo.nisn,
            student_nis: studentInfo?.nis || null,
        }
    }
}

export default new DormitoryService()