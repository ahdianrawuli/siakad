import parentService from '../services/parent.service';
import HttpError from '../utils/error-handler.utils'
import { ParentListSchema, ParentGroupBySchema } from '../validations/parent.schema';
import { CreateGuardianStandAloneSchema } from '../validations/student.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = ParentListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await parentService.getList(req.query);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function createparent(req: any, res: any, next: any) {
    try {
        const validate = CreateGuardianStandAloneSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await parentService.create(req.body, req.user_data.user_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function groupBy(req: any, res: any, next: any) {
    try {
        const validate = ParentGroupBySchema.safeParse(req.query)

        if (!validate.success) {
            return next(new HttpError("Validation error", 400, validate.error.issues))
        }

        const result = await parentService.groupBy(req.query, req?.user_data?.school_id)
        res.success(result)
    } catch (error) {
        next(error)
    }
}

export default {
    getList,
    createparent,
    groupBy,
}