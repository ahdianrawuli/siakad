import { LoggedInUserdata } from "../types/app.types";
import { StudentAchievementWhereInput } from "../types/prisma.types";
import HttpError from "../utils/error-handler.utils";
import { generateOrderBy, generatePagination, generateTotalPage, strDateToIso } from "../utils/general.utils";
import {
    CreateStudentAchievementSchema,
    UpdateStudentAchievementSchema,
    StudentAchievementListSchema,
    VerifyStudentAchievementSchema,
} from "../validations/student-achievement.schema";
import studentService from "./student.service";
import studentAchievementModel from "../models/student-achievement.model";

class StudentAchievementService {
    async getStudentAchievementLists(params: StudentAchievementListSchema, school_id: string): Promise<any> {
        const {
            page,
            limit,
            search,
            sort,
            student_id,
        } = params

        const pagination = generatePagination(page, limit)

        const qSort = generateOrderBy(sort)

        const where: StudentAchievementWhereInput = {
            ...(student_id && {
                student_id
            }),
            ...(search && {
                OR: [
                    {
                        title: {
                            contains: search,
                            mode: 'insensitive'
                        }
                    },
                    {
                        field: {
                            contains: search,
                            mode: 'insensitive'
                        }
                    },
                    {
                        organizer: {
                            contains: search,
                            mode: 'insensitive'
                        }
                    },
                    {
                        description: {
                            contains: search,
                            mode: 'insensitive'
                        }
                    },
                ]
            }),
        };

        const include = {
            student: {
                select: {
                    name: true,
                    nisn: true,
                }
            }
        }

        let [count, achievements] = await studentAchievementModel.findStudentAchievementsWithCondition(where, qSort, pagination, include)

        return {
            item: achievements,
            meta: {
                page: Number(page),
                limit: Number(limit),
                total_page: generateTotalPage(count, Number(limit) || 10),
                total_items: count,
            }
        }
    }

    async getStudentAchievementDetail(id: string, user_data: LoggedInUserdata): Promise<any> {
        const studentAchievement = await studentAchievementModel.findStudentAchievement({
            id
        }, {
            student: {
                select: {
                    id: true,
                    school_id: true,
                    name: true,
                }
            },
        })

        if (!studentAchievement) throw new HttpError('Data not found', 404)

        await this._validateSelectedStudentAchievement(studentAchievement.student.id, user_data.school_id)

        return studentAchievement
    }

    async createStudentAchievement(payload: CreateStudentAchievementSchema, user_data: LoggedInUserdata): Promise<any> {
        await this._validateSelectedStudentAchievement(payload.student_id, user_data.school_id)
        const findDuplicate = await studentAchievementModel.findStudentAchievement({
            student_id: payload.student_id,
            title: payload.title,
        })

        if (findDuplicate) {
            throw new HttpError('Achievement has been created before.', 400)
        }

        const achievement = await studentAchievementModel.storeStudentAchievement({
            ...payload,
            date: strDateToIso(payload.date) || new Date(),
            created_by: user_data.user_id,
        })

        if (!achievement) {
            throw new HttpError('Something went wrong. Please try again later', 500)
        }

        return achievement
    }

    async editStudentAchievement(payload: UpdateStudentAchievementSchema, student_achievement_id: string, user_data: LoggedInUserdata): Promise<any> {
        const achievementData = await studentAchievementModel.findStudentAchievement({
            id: student_achievement_id
        })

        if (!achievementData) throw new HttpError('Invalid selected data', 400)

        await this._validateSelectedStudentAchievement(achievementData.student_id, user_data.school_id)
        const achievement = await studentAchievementModel.updateStudentAchievement({
            ...payload,
            date: strDateToIso(payload.date) || new Date(),
            updated_by: user_data.user_id,
        }, {
            id: student_achievement_id
        })

        if (!achievement) {
            throw new HttpError('Something went wrong. Please try again later', 500)
        }

        return achievement
    }

    async verifyStudentAchievement(payload: VerifyStudentAchievementSchema, student_achievement_id: string, user_data: LoggedInUserdata): Promise<any> {
        const achievementData = await studentAchievementModel.findStudentAchievement({
            id: student_achievement_id
        })

        if (!achievementData) throw new HttpError('Invalid selected data', 400)

        const achievement = await studentAchievementModel.updateStudentAchievement({
            status: payload.status,
            updated_by: user_data.user_id,
        }, {
            id: student_achievement_id
        })

        if (!achievement) {
            throw new HttpError('Something went wrong. Please try again later', 500)
        }

        return achievement
    }

    async deleteStudentAchievement(id: string, user_data: LoggedInUserdata): Promise<any> {
        const selectedData = await studentAchievementModel.findStudentAchievement({
            id
        });
        await this._validateSelectedStudentAchievement(selectedData.student_id, user_data.school_id)

        if (!selectedData) {
            throw new HttpError('Achievementnot found!', 400)
        }

        return studentAchievementModel.deleteStudentAchievementById(id)
    }

    async _validateSelectedStudentAchievement(selected_student_id: string, user_school_id: string): Promise<void> {
        let allowed = true
        const student = await studentService.findById(selected_student_id)
        if (!student || student.school_id !== user_school_id) {
            allowed = false
        }

        if (!allowed) {
            throw new HttpError('Forbidden action.', 403)
        }
    }
}

export default new StudentAchievementService()