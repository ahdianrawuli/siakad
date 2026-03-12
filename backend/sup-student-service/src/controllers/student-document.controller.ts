import HttpError from '../utils/error-handler.utils'
import studentDocumentService from '../services/student-document.service'
import { DocumentListsSchema, CreateDocumentSchema } from '../validations/student-document.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = DocumentListsSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await studentDocumentService.getListDocument(req.query);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function createDocument(req: any, res: any, next: any) {
    try {
        const user_data = req.body?.user_data ? req.body.user_data : req.user_data;
        const validate = CreateDocumentSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const document = await studentDocumentService.create(req.body, user_data);
        res.success(document);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    createDocument,
}