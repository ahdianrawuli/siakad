import studentService from '../services/student.service';
import HttpError from '../utils/error-handler.utils'
import {
    CreateSchema,
    DeleteSchema,
    GetListSchema,
    RegistrationStatusUpdateSchema,
    UpdateSchema,
    StudentGroupBySchema,
    UpdateRegistrationSchema
} from '../validations/student.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await studentService.getList(req.query, req.user_data.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function getStudentDetail(req: any, res: any, next: any) {
    try {
        if (!req.params.id) {
            return next(new HttpError('ID Siswa wajib diisi', 400))
        }

        const users = await studentService.getStudentDetail(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function getRegistrationStatusDetail(req: any, res: any, next: any) {
    try {
        const { identifier } = req.params;

        if (!identifier) {
            return next(new HttpError('NISN atau Nomor Pendaftaran wajib diisi', 400));
        }

        const result = await studentService.getRegistrationStatusDetail(identifier);

        if (!result) {
            return next(new HttpError('Data pendaftar tidak ditemukan', 404));
        }

        res.success(result);
    } catch (error) {
        next(error);
    }
};

async function createStudent(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (req.body.school_id !== req.user_data.school_id) {
            return next(new HttpError('Forbidden', 403))
        }

        const users = await studentService.create(req.body, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function register(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, JSON.stringify(validate.error.issues)))
        }

        console.log('REQ BODY : ', JSON.stringify(req.body))
        const users = await studentService.create(req.body, null);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function updateStudent(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.id) {
            return next(new HttpError('Validation error', 400))
        }

        const users = await studentService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function internalUpdateStudent(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.id) {
            return next(new HttpError('Validation error', 400))
        }

        const users = await studentService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: null });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deleteStudent(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await studentService.deleteStudent(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function UpdateRegistrationStatus(req: any, res: any, next: any) {
    try {
        console.log('[STUDENT UPDATE REGISTER STATUS] Req Body : ', JSON.stringify(req.body))
        console.log('[STUDENT UPDATE REGISTER STATUS] Req Params :', JSON.stringify(req.params))
        const validate = RegistrationStatusUpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.id) {
            return next(new HttpError('ID Siswa wajib diisi', 400))
        }

        const users = await studentService.UpdateRegistrationStatus(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function internalUpdateRegistrationStatus(req: any, res: any, next: any) {
    try {
        console.log('[STUDENT INTERNAL UPDATE REGISTER STATUS] Req Body : ', JSON.stringify(req.body))
        console.log('[STUDENT INTERNAL UPDATE REGISTER STATUS] Req Params :', JSON.stringify(req.params))
        const validate = RegistrationStatusUpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.id) {
            return next(new HttpError('ID Siswa wajib diisi', 400))
        }

        const users = await studentService.UpdateRegistrationStatus(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: null });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function getRegsitrationHistoryList(req: any, res: any, next: any) {
    try {
        if (!req.params.id) {
            return next(new HttpError('ID Siswa wajib diisi', 400))
        }

        const users = await studentService.GetRegistrationHistory(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function groupBy(req: any, res: any, next: any) {
    try {
        const validate = StudentGroupBySchema.safeParse(req.query)

        if (!validate.success) {
            return next(new HttpError("Validation error", 400, validate.error.issues))
        }

        const result = await studentService.groupBy(req.query, req?.user_data?.school_id)
        res.success(result)
    } catch (error) {
        next(error)
    }
}

async function generateExamCard(req: any, res: any, next: any) {
    try {
        const examCard = await studentService.generateExamCard(req.params.student_id)
        console.log('Exam Card :: ', examCard)
        res.success(examCard)
    } catch (error) {
        next(error)
    }
}

async function updateStudentRegistrationInfo(req: any, res: any, next: any) {
    try {
        const validate = UpdateRegistrationSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (req.body.school_id !== req.user_data.school_id) {
            return next(new HttpError('Forbidden', 403))
        }

        const users = await studentService.updateStudentRegistrationInfo(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function regenerateStudentExamCard(req: any, res: any, next: any) {
    try {
        const result = await studentService.regenerateStudentExamCard(req.body.school_id);
        res.success(result);
    } catch (error) {
        next(error);
    }
};

export default {
    getList,
    getStudentDetail,
    getRegistrationStatusDetail,
    createStudent,
    updateStudent,
    internalUpdateStudent,
    deleteStudent,
    register,
    UpdateRegistrationStatus,
    internalUpdateRegistrationStatus,
    getRegsitrationHistoryList,
    groupBy,
    generateExamCard,
    updateStudentRegistrationInfo,
    regenerateStudentExamCard
}