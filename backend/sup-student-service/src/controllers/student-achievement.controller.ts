import studentAchievementService from '../services/student-achievement.service';
import HttpError from '../utils/error-handler.utils'
import {
    StudentAchievementListSchema,
    CreateStudentAchievementSchema,
    DetailStudentAchievementSchema,
    UpdateStudentAchievementSchema,
    DeleteStudentAchievementSchema,
    VerifyStudentAchievementSchema,
} from '../validations/student-achievement.schema';

class StudentAchievementController {
    async getListStudentAchievement(req: any, res: any, next: any) {
        try {
            const validate = StudentAchievementListSchema.safeParse(req.query);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await studentAchievementService.getStudentAchievementLists(validate.data, req.user_data.school_id);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async getStudentAchievementDetail(req: any, res: any, next: any) {
        try {
            const validate = DetailStudentAchievementSchema.safeParse(req.params);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await studentAchievementService.getStudentAchievementDetail(validate.data.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async createStudentAchievement(req: any, res: any, next: any) {
        try {
            const validate = CreateStudentAchievementSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await studentAchievementService.createStudentAchievement(validate.data, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async updateStudentAchievement(req: any, res: any, next: any) {
        try {
            const validate = UpdateStudentAchievementSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            if (!req.params.id) {
                return next(new HttpError('Invalid selected updated data', 400))
            }

            const result = await studentAchievementService.editStudentAchievement(validate.data, req.params.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async verifyStudentAchievement(req: any, res: any, next: any) {
        try {
            const validate = VerifyStudentAchievementSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            if (!req.params.id) {
                return next(new HttpError('Invalid selected data', 400))
            }

            const result = await studentAchievementService.verifyStudentAchievement(validate.data, req.params.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async deleteStudentAchievement(req: any, res: any, next: any) {
        try {
            const validate = DeleteStudentAchievementSchema.safeParse(req.params);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await studentAchievementService.deleteStudentAchievement(validate.data.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };
}

export default new StudentAchievementController()