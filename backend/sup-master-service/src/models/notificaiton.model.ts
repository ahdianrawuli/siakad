import { 
    notification as Notification, 
    Prisma, 
    PrismaClient, 
    NotificationType,
    NotificationMethods,
    NotificationChannels
} from "../generated/client";
const prisma = new PrismaClient();

import {
    NotificationWhereInput,
    NotificationOrderByWithRelationInput,
    NotificationUncheckedCreateInput,
    NotificationUpdateInput,
} from '../types/prisma.types'

/**
 * Create Notification
 */
export async function createNotification(
    payload: NotificationUncheckedCreateInput
): Promise<Notification> {
    return prisma.notification.create({
        data: payload,
    })
}

/**
 * Bulk Create Notifications
 */
export async function createManyNotifications(
    payloads: NotificationUncheckedCreateInput[]
): Promise<Prisma.BatchPayload> {
    return prisma.notification.createMany({
        data: payloads,
    })
}

/**
 * Update Notification
 */
export async function updateNotification(
    condition: NotificationWhereInput,
    payload: NotificationUpdateInput
): Promise<Notification | null> {
    return prisma.notification.updateMany({
        where: condition,
        data: payload,
    }) as any
}

/**
 * Set Notification as Read
 */
export async function setNotificationRead(
    id: number
): Promise<Notification | null> {
    return prisma.notification.update({
        where: { id },
        data: { is_read: true },
    })
}

/**
 * Find Notification by ID
 */
export async function findNotificationById(
    id: number,
): Promise<Notification | null> {
    return prisma.notification.findUnique({
        where: { id },
    })
}

/**
 * Find Notifications with condition, pagination, order, and include
 */
export async function findNotificationsWithCondition(
    condition: NotificationWhereInput,
    order: NotificationOrderByWithRelationInput,
    pagination = { take: 10, skip: 0 },
): Promise<[number, Notification[]]> {
    return await Promise.all([
        prisma.notification.count({ where: condition }),
        prisma.notification.findMany({
            where: condition,
            orderBy: order,
            take: pagination.take,
            skip: pagination.skip,
        }),
    ])
}

/**
 * Find Notifications by Type
 */
export async function findNotificationsByType(
    type: NotificationType,
): Promise<Notification[]> {
    return prisma.notification.findMany({
        where: { type },
    })
}

/**
 * Find Notifications by Method
 */
export async function findNotificationsByMethod(
    method: NotificationMethods,
): Promise<Notification[]> {
    return prisma.notification.findMany({
        where: { method },
    })
}

/**
 * Find Notifications by Channel
 */
export async function findNotificationsByChannel(
    channel: NotificationChannels,
): Promise<Notification[]> {
    return prisma.notification.findMany({
        where: { channel },
    })
}

/**
 * Find Notifications by School ID
 */
export async function findNotificationsBySchoolId(
    school_id: string,
): Promise<Notification[]> {
    return prisma.notification.findMany({
        where: { school_id },
    })
}

/**
 * Delete Notification by ID
 */
export async function deleteNotification(id: number): Promise<Notification> {
    return prisma.notification.delete({
        where: { id },
    })
}

/**
 * Delete Many Notifications by condition
 */
export async function deleteNotifications(
    condition: NotificationWhereInput
): Promise<Prisma.BatchPayload> {
    return prisma.notification.deleteMany({
        where: condition,
    })
}