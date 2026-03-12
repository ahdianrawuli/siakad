import sppService from "../services/spp.service";
import { ForbiddenErrorMessage } from "../types/const/error.const";
import HttpError from "../utils/error-handler.utils";
import { ApproveSppFeeSchema, CreateSppFeeSchema, GetListSppByStudent, GetListSppFeeByAcademicYearSchema, PaySppBillSchema, ValidatSppPaymentSchema } from "../validations/spp.schema";

class SppController {
    async getListSppFee(req: any, res: any, next: any) {
        try {
            const validate = GetListSppFeeByAcademicYearSchema.safeParse(req.query);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await sppService.getListSppFeeByAcademicYear(req.query, req.user_data.school_id);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async createSppFee(req: any, res: any, next: any) {
        try {
            const validate = CreateSppFeeSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            if (validate.data.school_id !== req.user_data.school_id) {
                return next(new HttpError(ForbiddenErrorMessage, 403))
            }

            const result = await sppService.createSppFee(validate.data, req.user_data.user_id);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async validateSppFee(req: any, res: any, next: any) {
        try {
            const validate = ApproveSppFeeSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await sppService.validateSppFee(validate.data, req.user_data.user_id);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async paySpp(req: any, res: any, next: any) {
        try {
            const validate = PaySppBillSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await sppService.pay(validate.data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async validateSppPayment(req: any, res: any, next: any) {
        try {
            const validate = ValidatSppPaymentSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await sppService.validate(validate.data.spp_bill_id, req.user_data.user_id);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };

    async getListSppListByStudent(req: any, res: any, next: any) {
        try {
            const validate = GetListSppByStudent.safeParse(req.query);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const result = await sppService.getListSppByStudent(validate.data);
            res.success(result);
        } catch (error) {
            next(error)
        }
    };
}

export default new SppController()
