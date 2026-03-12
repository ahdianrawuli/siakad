import apiClient from '../utils/api-client.utils';
import HttpError from "../utils/error-handler.utils"
import { SendNotificaitonSchema, GetNotificationListsSchema } from '../validations/notification.schema';
import { UserEntities, NotificationType, NotificationChannels, NotificationMethods } from '../generated/client'
import { createManyNotifications, findNotificationsWithCondition } from '../models/notificaiton.model'
import { NotificationWhereInput } from '../types/prisma.types';
import { firebaseAdmin } from "../utils/firebase.utils";
import { generateOrderByWithDefault, generateTotalPage, generatePagination, parseEnumFieldFilter } from "../utils/general.utils"

async function sendNotification(payload: SendNotificaitonSchema): Promise<any> {
    const {
        user_id_from,
        user_entity_from,
        user_id_to,
        user_entity_to,
        school_id,
        type,
        channel,
        method,
        content,
    } = payload;

    if (process.env.HOST === 'localhost') {
        console.log('Skipping WA send in localhost environment');
        return null;
    }

    const getFcmTokens = await apiClient({
        method: 'GET',
        url: process.env.USER_SERVICE_HOST + `/fcm-token/school/${school_id}`,
    });

    const userTokens = getFcmTokens?.data || []
    const fcmTokens = getFcmTokens.success && Array.isArray(getFcmTokens.data)
        ? (getFcmTokens.data as { token?: string }[]).flatMap(i => i.token ? [i.token] : [])
        : [];

    if (fcmTokens.length && type === NotificationType.FIREBASE) {
        const message = {
            tokens: fcmTokens.map((token) => token),
            notification: {
                title: `${channel} - ${method}`,
                body: JSON.stringify(content),
            },
            data: {
                channel,
                method,
                school_id,
            },
        };

        try {
            const notifData: any[] = [];
            const response = await firebaseAdmin.messaging().sendEachForMulticast(message);
            if (response.successCount > 0) {
                const responses = response?.responses
                userTokens.map((userToken: any, keyUser: any) => {
                    // console.log('User Token : ', userToken)
                    // console.log('Key User : ', keyUser)
                    let notification_id = responses[keyUser].messageId?.split("/").pop();
                    // console.log('Notification : ', notification_id)

                    if (notification_id) {
                        notifData.push({
                            notification_id,
                            user_id_from,
                            user_entity_from,
                            user_id_to: userToken?.id,
                            user_entity_to: UserEntities[userToken?.user?.entity as keyof typeof UserEntities],
                            type,
                            channel,
                            method,
                            content,
                            school_id,
                        })
                    }
                })
            }

            await createManyNotifications(notifData);

            return notifData
        } catch (error) {
            console.error("Firebase send error:", error);
        }
    }

    return null
}

async function getNotificaitonLists(payload: GetNotificationListsSchema, school_id: string): Promise<any> {
    const {
        type,
        channel,
        method,
        limit = 10,
        page = 1,
        sort,
    } = payload

    const qSort = generateOrderByWithDefault(sort)
    const pagination = generatePagination(page, limit)

    let queryNotification: Record<string, any> =
        parseEnumFieldFilter(type, NotificationType, "type") || {};

    const queryChannel = parseEnumFieldFilter(channel, NotificationChannels, "channel");
    if (queryChannel)
        queryNotification = { ...queryNotification, ...queryChannel }

    const queryMethods = parseEnumFieldFilter(method, NotificationMethods, "method");
    if (queryMethods)
        queryNotification = { ...queryNotification, ...queryMethods }

    const where: NotificationWhereInput = {
        school_id,
        ...queryNotification
    }

    const [count, items] = await findNotificationsWithCondition(where, qSort, pagination)

    return {
        item: items,
        meta: {
            page: Number(page),
            limit: Number(limit),
            total_page: generateTotalPage(count, Number(limit) || 10),
            total_items: count,
        }
    }
}

export default {
    sendNotification,
    getNotificaitonLists
}