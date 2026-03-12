import internalService from '../services/internal.service';
import HttpError from '../utils/error-handler.utils'
import { BySchoolIdSchema } from '../validations/global.schema';
import { ByClassIdSchema, ByGradeAndProgramStudy, GetStudentListByClassSchema, StudentClassAddSchema, StudentClassBulkUpdateSchema, StudentClassUpdateSchema } from '../validations/student.schema';

async function createStudentClass(req: any, res: any, next: any) {
    try {
        const validate = StudentClassAddSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await internalService.addStudentClass(req.body);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function updateStudentClass(req: any, res: any, next: any) {
    try {
        const validate = StudentClassUpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.id) {
            return next(new HttpError('No student selected', 400))
        }

        const result = await internalService.updateClassStatus(req.body, req.params.id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function updateBulkkStudentClass(req: any, res: any, next: any) {
    try {
        const validate = StudentClassBulkUpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.id) {
            return next(new HttpError('No student selected', 400))
        }

        const result = await internalService.updateBulkClassStatus(req.body, req.params.id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getStudentClass(req: any, res: any, next: any) {
    try {
        const validate = GetStudentListByClassSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await internalService.getListStudentByClass(req.query);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getStudentClassCount(req: any, res: any, next: any) {
    try {
        const validate = ByClassIdSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await internalService.getStudentClassCount(validate.data.class_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getStudentSchoolCount(req: any, res: any, next: any) {
    try {
        const validate = BySchoolIdSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await internalService.getStudentSchoolCount(validate.data.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getStudentByGradeAndProgramStudy(req: any, res: any, next: any) {
    try {
        const validate = ByGradeAndProgramStudy.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await internalService.getListStudentByGradeAndProgramStudy(validate.data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

export default {
    createStudentClass,
    updateStudentClass,
    getStudentClass,
    updateBulkkStudentClass,
    getStudentClassCount,
    getStudentSchoolCount,
    getStudentByGradeAndProgramStudy,
}