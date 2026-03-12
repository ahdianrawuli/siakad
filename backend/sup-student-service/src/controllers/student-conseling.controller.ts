import studentConselingService from '../services/student-conseling.service';
import HttpError from '../utils/error-handler.utils'
import {
    StudentConselingListSchema,
    CreateStudentConselingSchema,
    DetailStudentConselingSchema,
    UpdateStudentConselingSchema,
    DeleteStudentConselingSchema,
    ApprovalStudentConselingSchema,
    ResultStudentConselingSchema,
} from '../validations/student-conseling.schema';

class StudentConselingController {
    async getListStudentConseling(req: any, res: any, next: any) {
        try {
            const validate = StudentConselingListSchema.safeParse(req.query);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await studentConselingService.getStudentConselingLists(validate.data, req.user_data.school_id);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async getStudentConselingDetail(req: any, res: any, next: any) {
        try {
            const validate = DetailStudentConselingSchema.safeParse(req.params);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await studentConselingService.getStudentConselingDetail(validate.data.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async createStudentConseling(req: any, res: any, next: any) {
        try {
            const validate = CreateStudentConselingSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await studentConselingService.createStudentConseling(validate.data, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async updateStudentConseling(req: any, res: any, next: any) {
        try {
            const validate = UpdateStudentConselingSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            if (!req.params.id) {
                return next(new HttpError('Invalid selected updated data', 400))
            }

            const result = await studentConselingService.editStudentConseling(validate.data, req.params.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async approveStudentConseling(req: any, res: any, next: any) {
        try {
            const validate = ApprovalStudentConselingSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            if (!req.params.id) {
                return next(new HttpError('Invalid selected data', 400))
            }

            const result = await studentConselingService.approveStudentConseling(validate.data, req.params.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async resultStudentConseling(req: any, res: any, next: any) {
        try {
            const validate = ResultStudentConselingSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            if (!req.params.id) {
                return next(new HttpError('Invalid selected data', 400))
            }

            const result = await studentConselingService.resultStudentConseling(validate.data, req.params.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async ackStudentConseling(req: any, res: any, next: any) {
        try {
            if (!req.params.id) {
                return next(new HttpError('Invalid selected data', 400))
            }

            const result = await studentConselingService.ackStudentConseling(req.params.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async deleteStudentConseling(req: any, res: any, next: any) {
        try {
            const validate = DeleteStudentConselingSchema.safeParse(req.params);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await studentConselingService.deleteStudentConseling(validate.data.id, req.user_data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };
}

export default new StudentConselingController()