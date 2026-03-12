import schoolStructureService from '../services/school-structure.service';
import HttpError from '../utils/error-handler.utils'
import { CreateSchema, DeleteSchema, GetListSchema, UpdateSchema } from '../validations/staff.schema';

async function createSchoolStructure(req: any, res: any, next: any) {
    try {
        const validate = CreateSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        if (req.body.school_id !== req.user_data.school_id) {
            return next(new HttpError('Forbidden', 403))
        }

        const users = await schoolStructureService.create(req.body, req.user_data);
        res.success(users);
    } catch (error) {
        next(error)
    }
};

// async function updateSchoolStructure(req: any, res: any, next: any) {
//     try {
//         const validate = UpdateSchema.safeParse(req.body);

//         if (!validate.success) {
//             return next(new HttpError('Validation error', 400, validate.error.issues))
//         }

//         const users = await schoolStructureService.update(validate.data, req.params.id, { user_id: req.user_data.user_id, school_id: req.user_data.school_id });
//         res.success(users);
//     } catch (error) {
//         next(error)
//     }
// };

// async function deleteSchoolStructure(req: any, res: any, next: any) {
//     try {
//         const validate = DeleteSchema.safeParse(req.params);

//         if (!validate.success) {
//             return next(new HttpError('Validation error', 400, validate.error.issues))
//         }

//         const users = await schoolStructureService.deleteSchoolStructure(req.params.id, req.user_data.user_id);
//         res.success(users);
//     } catch (error) {
//         next(error)
//     }
// };

// async function detailSchoolStructure(req: any, res: any, next: any) {
//     try {
//         const validate = DeleteSchema.safeParse(req.params);

//         if (!validate.success) {
//             return next(new HttpError('Validation error', 400, validate.error.issues))
//         }

//         const users = await schoolStructureService.getSchoolStructureDetail(req.params.id, req.user_data.user_id);
//         res.success(users);
//     } catch (error) {
//         next(error)
//     }
// };

export default {
    createSchoolStructure,
    // updateSchoolStructure,
    // deleteSchoolStructure,
    // detailSchoolStructure,
}