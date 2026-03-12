import HttpError from '../utils/error-handler.utils'
import {
    GetListSchema,
    GuardianParentSchema,
    SummarySchema,
    UpdateStudentRegistrationSchema,
    UpdatePpdbInfoStudentRegistrationsSchema,
    RegistrationApprovalSchema,
    RegistrationGroupBySchema,
} from '../validations/registration.schema'
import registrationService from '../services/registration.service'

async function getLists(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await registrationService.getLists(req.query, req.user_data, req.headers.authorization);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function getDetailByParentId(req: any, res: any, next: any) {
    try {
        const validate = GuardianParentSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await registrationService.getDetail(req.body);
        res.success(result);
    } catch (error) {
        next(error)
    }
}

async function getRegistrationSummary(req: any, res: any, next: any) {
    try {
        const validate = SummarySchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await registrationService.registrationSummary(validate.data.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
}

async function getHistoryList(req: any, res: any, next: any) {
    try {
        const users = await registrationService.getRegistrationHistory(req.user_data.school_id, req.headers.authorization);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function updateStudentRegistration(req: any, res: any, next: any) {
    try {
        const validate = UpdateStudentRegistrationSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (!req.params.id) {
            return next(new HttpError('ID Siswa wajib diisi', 400))
        }

        const document = await registrationService.updateStudentRegistration(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(document);
    } catch (error) {
        next(error)
    }
}

async function deleteStudentRegistration(req: any, res: any, next: any) {
    try {
        if (!req.params.id) {
            return next(new HttpError('ID Siswa wajib diisi', 400))
        }

        const deletedStudent = await registrationService.deleteStudentRegistration(req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(deletedStudent);
    } catch (error) {
        next(error)
    }
}

async function updatePpdbInfo(req: any, res: any, next: any) {
    try {
        const validate = UpdatePpdbInfoStudentRegistrationsSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues));
        }

        const ppdbUpdate = await registrationService.UpdatePpdbInfo(req.body);
        res.success(ppdbUpdate)
    } catch (error) {
        next(error)
    }
}

async function groupBy(req: any, res: any, next: any) {
    try {
        const validate = RegistrationGroupBySchema.safeParse(req.query)

        if (!validate.success) {
            return next(new HttpError("Validation error", 400, validate.error.issues))
        }

        const result = await registrationService.groupBy(req.query, req?.user_data?.school_id)
        res.success(result)
    } catch (error) {
        next(error)
    }
}

async function exportData(req: any, res: any, next: any) {
    try {
        const workbook = await registrationService.ExportData({
            user_id: req.user_data.user_id,
            school_id: req.user_data.school_id,
        });

        const filename = `data-registrasi-${new Date()
            .toISOString()
            .split("T")[0]}.xlsx`;

        res.setHeader(
            "Content-Disposition",
            `attachment; filename="${filename}"`
        );
        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        // ✅ tulis ke buffer dulu agar aman & file lengkap
        const buffer = await workbook.xlsx.writeBuffer();

        // ✅ kirim buffer sebagai file binary
        res.send(Buffer.from(buffer));
    } catch (error) {
        next(error)
    }
}

async function approveRegistration(req: any, res: any, next: any) {
    try {
        const validate = RegistrationApprovalSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const approval = await registrationService.ApproveRegistration(validate.data, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(approval);
    } catch (error) {
        next(error)
    }
}

async function getTotalRegistrationByPpdb(req: any, res: any, next: any) {
    try {
        const result = await registrationService.getTotalRegistrationByPpdb(req?.body?.ppdb_id, req.user_data.school_id)
        res.success(result);
    } catch (error) {
        next(error)
    }
}

async function changeGCStorageName(req: any, res: any, next: any) {
    try {
        const result = await registrationService.changeGCStorageName();

        res.success(result)
    } catch (error) {
        next(error)
    }
}

export default {
    getLists,
    getDetailByParentId,
    getRegistrationSummary,
    getHistoryList,
    updateStudentRegistration,
    deleteStudentRegistration,
    updatePpdbInfo,
    groupBy,
    exportData,
    approveRegistration,
    getTotalRegistrationByPpdb,
    changeGCStorageName
}