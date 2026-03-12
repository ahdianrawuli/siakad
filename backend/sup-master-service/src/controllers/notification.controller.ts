import HttpError from '../utils/error-handler.utils'
import { GetNotificationListsSchema, SendNotificaitonSchema } from '../validations/notification.schema'
import notificationService from '../services/notification.service'

async function sendNotification(req: any, res: any, next: any) {
    try {
        const validate = SendNotificaitonSchema.safeParse(req.body)

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await notificationService.sendNotification(req.body);
        res.success(result);
    } catch (error) {
        next(error)
    }
}

async function getNotificaitonLists(req: any, res: any, next: any) {
    try {
        const validate = GetNotificationListsSchema.safeParse(req.query)

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const result = await notificationService.getNotificaitonLists(req.query, req.user_data?.school_id);
        res.success(result);
    } catch (error) {
        next(error)
    }
}

export default {
    sendNotification,
    getNotificaitonLists
}