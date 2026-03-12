import invoiceService from '../services/invoice.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DeleteSchema, FindPaymentTypeSchema, GetListSchema, PaySchema, UpdateSchema } from '../validations/invoice.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await invoiceService.getList(req.query, req.user_data.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function getListsBatch(req: any, res: any, next: any) {
    try {
        const lists = await invoiceService.getListBatch(req.body);
        res.success(lists);
    } catch (error) {
        next(error)
    }
};  

async function getInvoiceDetail(req: any, res: any, next: any) {
    try {
        if (!req.params.id) {
            return next(new HttpError('ID Invoice wajib diisi', 400))
        }

        const users = await invoiceService.findById(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function createInvoice(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, JSON.stringify(validate.error.issues)))
        }

        const users = await invoiceService.create(req.body, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function updateInvoice(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await invoiceService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deleteInvoice(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await invoiceService.deleteInvoice(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function payInvoice(req: any, res: any, next: any) {
    try {
        const validate = PaySchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await invoiceService.pay(req.body);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function validateInvoice(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await invoiceService.validate(req.params.id, req.user_data.user_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function internalValidateInvoice(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await invoiceService.validate(req.params.id, 'system');
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function findPaymentTypeByType(req: any, res: any, next: any) {
    try {
        const validate = FindPaymentTypeSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await invoiceService.findPaymentTypeByType(req.params.school_id, req.params.type);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getInvoiceByStudentId(req: any, res: any, next: any) {
    try {
        if (!req.params.student_id) {
            return next(new HttpError('Student ID wajib diisi', 400))
        }

        const users = await invoiceService.findInvoiceByStudentId(req.params.student_id, req?.body?.type ?? "PPDB");
        res.success(users);
    } catch (error) {
        next(error)
    }

}

export default {
    getList,
    getListsBatch,
    getInvoiceDetail,
    createInvoice,
    updateInvoice,
    deleteInvoice,
    payInvoice,
    validateInvoice,
    internalValidateInvoice,
    findPaymentTypeByType,
    getInvoiceByStudentId,
}