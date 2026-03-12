import HttpError from '../utils/error-handler.utils'
import { SendWaSchema } from '../validations/wareport.schema';
import waReportService from '../services/wareport.service';

async function sendWa(req: any, res: any, next: any) {
    try {
        const validate = SendWaSchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await waReportService.sendWa(req.body);
        res.success(result);
    } catch (error) {
        next(error)
    }
};

export default {
    sendWa,
}