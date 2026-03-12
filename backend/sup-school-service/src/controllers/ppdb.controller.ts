import ppdbService from '../services/ppdb.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DetailSchema, DeleteSchema, GetListSchema, UpdateSchema, SchoolIdSchema, PpdbIdSchema } from '../validations/ppdb.schema';

async function getList(req: any, res: any, next: any) {
    try {
        const validate = GetListSchema.safeParse(req.query);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await ppdbService.getList(req.query, req.user_data.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function createPpdb(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (req.body.school_id !== req.user_data.school_id) {
            return next(new HttpError('Forbidden', 403))
        }

        const users = await ppdbService.create(req.body, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function updatePpdb(req: any, res: any, next: any) {
    try {
        const validate = UpdateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await ppdbService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function deletePpdb(req: any, res: any, next: any) {
    try {
        const validate = DeleteSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await ppdbService.deletePpdb(req.params.id, req.user_data.user_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailPpdb(req: any, res: any, next: any) {
    try {
        const validate = DetailSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await ppdbService.getPpdbDetail(req.params.id);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

async function detailPpdbBySchoolId(req: any, res: any, next: any) {
    try {
        const validate = SchoolIdSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await ppdbService.getPpdbBySchoolId(req.params.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
}

async function detailActivePpdb(req: any, res: any, next: any) {
    try {
        const validate = SchoolIdSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await ppdbService.findActiveBySchoolId(req.params.school_id);
        res.success(users);
    } catch (error) {
        next(error)
    }
}

async function setActivePpdb(req: any, res: any, next: any) {
    try {
        const validate = PpdbIdSchema.safeParse(req.params);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await ppdbService.setActivePpdb(validate?.data?.id, req.user_data?.school_id)
        res.success(result)
    } catch (error) {
        next(error)
    }
}

export default {
    getList,
    createPpdb,
    updatePpdb,
    deletePpdb,
    detailPpdb,
    detailPpdbBySchoolId,
    detailActivePpdb,
    setActivePpdb,
}