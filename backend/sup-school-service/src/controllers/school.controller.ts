import schoolService from '../services/school.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DeleteSchema, GetListSchema, UpdateSchema } from '../validations/school.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await schoolService.getList(req.query, req.user_data.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function createSchool(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await schoolService.create(req.body, req.user_data.user_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function updateSchool(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await schoolService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deleteSchool(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await schoolService.deleteSchool(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailSchool(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await schoolService.getSchoolDetail(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function schoolByName(req: any, res: any, next: any) {
    try {
        const school = await schoolService.findByName(req.query?.name)

        res.success(school)
    } catch (error) {
        next(error)
    }
}

async function getListFoundationSchool(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await schoolService.getListFoundationSchools(req.query, req.params.foundation_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

async function getSchoolSummary(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await schoolService.schoolSummary(req.params.id);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

export default {
    getList,
    createSchool,
    updateSchool,
    deleteSchool,
    detailSchool,
    schoolByName,
    getListFoundationSchool,
    getSchoolSummary,
}