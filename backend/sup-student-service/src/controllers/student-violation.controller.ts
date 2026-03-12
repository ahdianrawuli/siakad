import studentViolationService from '../services/student-violation.service';
import HttpError from '../utils/error-handler.utils'
import {
    ViolationListSchema,
    CreateViolationSchema,
    DetailViolationSchema,
    UpdateViolationSchema,
    DeleteViolationSchema,
    StudentViolationListSchema,
    StudentListsViolationSchema,
    CreateStudentViolationSchema,
    DetailStudentViolationSchema,
    UpdateStudentViolationSchema,
    DeleteStudentViolationSchema,
} from '../validations/student-violation.schema';

async function getListMaster(req: any, res: any, next: any) {
    try {
        const validate = ViolationListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await studentViolationService.getListViolationMaster(validate.data, req.user_data.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getViolationMasterDetail(req: any, res: any, next: any) {
    try {
        const validate = DetailViolationSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await studentViolationService.getViolationMasterDetail(validate.data.id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function createViolationMaster(req: any, res: any, next: any) {
    try {
        const validate = CreateViolationSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await studentViolationService.createViolationMaster(validate.data, req.user_data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function updateViolationMaster(req: any, res: any, next: any) {
    try {
        const validate = UpdateViolationSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.id) {
            return next(new HttpError('Invalid selected updated data', 400))
        }

        const result = await studentViolationService.editViolationMaster(validate.data, req.params.id, req.user_data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function deleteViolationMaster(req: any, res: any, next: any) {
    try {
        const validate = DeleteViolationSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await studentViolationService.deleteViolationMaster(validate.data.id, req.user_data.user_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

// STUDENT VALIDATION
async function getListStudentViolation(req: any, res: any, next: any) {
    try {
        const validate = StudentViolationListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.student_id) {
            return next(new HttpError('Invalid selected updated data', 400))
        }

        const result = await studentViolationService.getListStudentViolation(validate.data, req.params.student_id, req.user_data.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getStudentViolationDetail(req: any, res: any, next: any) {
    try {
        const validate = DetailStudentViolationSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await studentViolationService.getStudentViolationDetail(validate.data.id, req.user_data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

// GET ALL STUDENT VIOLATION LISTS
async function getStudentViolationLists(req: any, res: any, next: any) {
    try {
        const validate = StudentListsViolationSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await studentViolationService.getStudentViolationLists(validate.data, req.user_data.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
}

async function createStudentViolation(req: any, res: any, next: any) {
    try {
        const validate = CreateStudentViolationSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await studentViolationService.createStudentViolation(validate.data, req.user_data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function updateStudentViolation(req: any, res: any, next: any) {
    try {
        const validate = UpdateStudentViolationSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.id) {
            return next(new HttpError('Invalid selected updated data', 400))
        }

        const result = await studentViolationService.editStudentViolation(validate.data, Number(req.params.id), req.user_data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function deleteStudentViolation(req: any, res: any, next: any) {
    try {
        const validate = DeleteStudentViolationSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await studentViolationService.deleteStudentViolation(validate.data.id, req.user_data);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

export default {
    getListMaster,
    getViolationMasterDetail,
    createViolationMaster,
    updateViolationMaster,
    deleteViolationMaster,
    getListStudentViolation,
    getStudentViolationLists,
    getStudentViolationDetail,
    createStudentViolation,
    updateStudentViolation,
    deleteStudentViolation,
}