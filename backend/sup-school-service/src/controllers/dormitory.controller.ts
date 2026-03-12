import dormitoryService from "../services/dormitory.service";
import HttpError from "../utils/error-handler.utils";
import { AddDormitoryRoomStudentSchema, ByIdSchema, CreateDormitoryRoomSchema, CreateDormitorySchema, CreateDormitoryUnitSchema, GetListSchema, UpdateDormitoryRoomSchema, UpdateDormitorySchema, UpdateDormitoryUnitSchema } from "../validations/dormitory.schema";

class DormitoryController {
    async getListDormitory(req: any, res: any, next: any) {
        try {
            const validate = GetListSchema.safeParse(req.query);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.getList(req.query, req.user_data.school_id);
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async detailDormitory(req: any, res: any, next: any) {
        try {
            const validate = ByIdSchema.safeParse(req.params);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.getDormitoryDetail(req.params.id);
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async createDormitory(req: any, res: any, next: any) {
        try {
            const validate = CreateDormitorySchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.create(req.body, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async updateDormitory(req: any, res: any, next: any) {
        try {
            const validate = UpdateDormitorySchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async detailDormitoryRoom(req: any, res: any, next: any) {
        try {
            const validate = ByIdSchema.safeParse(req.params);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.getDormitoryRoomDetail(req.params.id);
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async createDormitoryRoom(req: any, res: any, next: any) {
        try {
            const validate = CreateDormitoryRoomSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.createDormitoryRoom(req.body, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async updateDormitoryRoom(req: any, res: any, next: any) {
        try {
            const validate = UpdateDormitoryRoomSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.updateDormitoryRoom(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async addDormitoryRoomStudent(req: any, res: any, next: any) {
        try {
            const validate = AddDormitoryRoomStudentSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.addDormitoryRoomStudent(req.body, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async getListDormitoryUnit(req: any, res: any, next: any) {
        try {
            const validate = GetListSchema.safeParse(req.query);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.getDormitoryUnitList(req.query, req.user_data.school_id);
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async createDormitoryUnit(req: any, res: any, next: any) {
        try {
            const validate = CreateDormitoryUnitSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.createDormitoryUnit(req.body, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async updateDormitoryUnit(req: any, res: any, next: any) {
        try {
            const validate = UpdateDormitoryUnitSchema.safeParse(req.body);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.updateDormitoryUnit(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };

    async deleteDormitoryUnit(req: any, res: any, next: any) {
        try {
            const validate = ByIdSchema.safeParse(req.params);

            if (!validate.success) {
                return next(new HttpError('Validation error', 400, validate.error.issues))
            }

            const users = await dormitoryService.deleteDormitoryUnit(validate.data.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
            res.success(users);
        } catch (error) {
            next(error)
        }
    };
}

export default new DormitoryController()