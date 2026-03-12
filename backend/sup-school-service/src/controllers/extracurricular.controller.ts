import extracurricularService from "../services/extracurricular.service";
import HttpError from "../utils/error-handler.utils";
import { CreateSchema, GetListSchema, UpdateSchema, ByIdSchema, AddExtracurricularStudentSchema, UpdateExtracurricularStudentSchema } from "../validations/extracurricular.schema";

class ExtracurricularController {
    async getListExtracurricular(req: any, res: any, next: any) {
        try {
            const validate = GetListSchema.safeParse(req.query);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await extracurricularService.getExtracurricularList(req.query, req.user_data.school_id);
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async createExtracurricular(req: any, res: any, next: any) {
        try {
            const validate = CreateSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            if (validate.data.school_id !== req.user_data.school_id) return next(new HttpError('Data tidak ditemukan', 400))

            const users = await extracurricularService.createExtracurricular(req.body, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async updateExtracurricular(req: any, res: any, next: any) {
        try {
            const validate = UpdateSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await extracurricularService.updateExtracurricular(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async detailExtracurricular(req: any, res: any, next: any) {
        try {
            const validate = ByIdSchema.safeParse(req.params);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await extracurricularService.detailExtracurricular(validate.data.id);
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async deleteExtracurricular(req: any, res: any, next: any) {
        try {
            const validate = ByIdSchema.safeParse(req.params);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await extracurricularService.deleteExtracurricular(validate.data.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async createExtracurricularStudent(req: any, res: any, next: any) {
        try {
            const validate = AddExtracurricularStudentSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await extracurricularService.addExtracurricularStudent(validate.data, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async updateExtracurricularStudent(req: any, res: any, next: any) {
        try {
            const validate = UpdateExtracurricularStudentSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await extracurricularService.updateExtracurricularStudent(Number(req.params.id), validate.data, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(result);
        } catch (error) {
            next(error)
        }
    };
}

export default new ExtracurricularController()