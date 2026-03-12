import z from 'zod'
import { UserEntities, NotificationType, NotificationChannels, NotificationMethods } from '../generated/client'

const UserEntitiesEnum = [UserEntities.GURU, UserEntities.ORANG_TUA, UserEntities.SISWA, UserEntities.STAFF] as const;
const NotificationTypeEnum = [NotificationType.FIREBASE, NotificationType.WHATSAPP] as const;
const NotificationChannelsEnum = [NotificationChannels.CURRICULUM, NotificationChannels.MASTER, NotificationChannels.PAYMENT, NotificationChannels.SCHOOL, NotificationChannels.STUDENT, NotificationChannels.USER] as const;
const NotificationMethodsEnum = [NotificationMethods.CREATE_DATA, NotificationMethods.DELETE_DATA, NotificationMethods.UPDATE_DATA, NotificationMethods.PARENTS, NotificationMethods.PAYMENT, NotificationMethods.REGISTRATION] as const;

const SendNotificaitonSchema = z.object({
    user_id_from: z.string(),
    user_entity_from: z.enum(UserEntitiesEnum),
    user_id_to: z.string().optional(),
    user_entity_to: z.enum(UserEntitiesEnum).optional(),
    school_id: z.string(),
    type: z.enum(NotificationTypeEnum),
    channel: z.enum(NotificationChannelsEnum),
    method: z.enum(NotificationMethodsEnum),
    content: z.object()
})

type SendNotificaitonSchema = z.infer<typeof SendNotificaitonSchema>

const GetNotificationListsSchema = z.object({
    type: z.string().optional(),
    channel: z.string().optional(),
    method: z.string().optional(),
    page: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    limit: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    sort: z.string().optional()
})

type GetNotificationListsSchema = z.infer<typeof GetNotificationListsSchema>

export {
    SendNotificaitonSchema,
    GetNotificationListsSchema
}