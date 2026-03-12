import prisma from '../utils/prisma.utils'
import {
    UserCreateInput,
    UserOrderByWithRelationInput,
    UserSelect,
    UserUncheckedCreateInput,
    UserUpdateInput,
    UserWhereInput,
    UserWhereUniqueInput,
    UserInclude
} from '../types/prisma.types';
import { OptionalString } from '../types/app.types';
import { LoginSourceEnum } from '../validations/auth.schema';
import { UserEntity } from '../generated/client';

async function findUsersWithCondition(condition: UserWhereInput, order: UserOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.user.count(),
        prisma.user.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
            include: {
                role: {
                    select: {
                        name: true,
                    }
                }
            }
        })
    ])
}

async function findAllUsersWithCondition(condition: UserWhereInput, order?: UserOrderByWithRelationInput): Promise<any> {
    return prisma.user.findMany({
        where: condition,
        orderBy: order,
        include: {
            role: {
                select: {
                    id: true,
                    name: true,
                }
            }
        }
    })
}

async function findUser(where: UserWhereInput, select: UserSelect | null = null): Promise<any> {
    try {
        return prisma.user.findFirst({
            where,
            select,
        })
    } catch (error) {
        console.error(error)
        throw new Error('Database error');
    }
}

async function findUserDetail(where: UserWhereInput, include?: UserInclude): Promise<any> {
    try {
        return prisma.user.findFirst({
            where,
            include,
        })
    } catch (error) {
        console.error(error)
        throw new Error('Database error');
    }
}

async function findUserByIdentifier(identifier: string, school_id?: string, source?: LoginSourceEnum) {
    try {
        const condition: UserWhereInput = {
            school_id,
            OR: [
                { email: identifier },
                { phone_number: identifier },
                { username: identifier }
            ]
        }

        if (source) {
            switch (source) {
                case LoginSourceEnum.CMS:
                    condition.entity = {
                        in: [
                            UserEntity.GURU,
                            UserEntity.STAFF
                        ]
                    }
                    break;
                default:
                    condition.entity = {
                        in: [
                            UserEntity.ORANG_TUA,
                            UserEntity.SISWA
                        ]
                    }
                    break;
            }
        }

        return prisma.user.findFirst({
            where: condition
        })
    } catch (error) {
        console.error(error)
        throw new Error('Database error');
    }
}

async function findExistIdentifier(email: OptionalString, phone_number: OptionalString, school_id?: OptionalString, entity?: keyof typeof UserEntity) {
    try {
        const where: UserWhereInput = {
            OR: [{ email }, { phone_number }],
        }

        const andConditions: UserWhereInput[] = [];

        if (school_id) andConditions.push({ school_id });
        if (entity) andConditions.push({ entity });

        if (andConditions.length > 0) {
            where.AND = andConditions;
        }

        return prisma.user.findFirst({ where });
    } catch (error) {
        console.error(error)
        throw new Error('Database error');
    }
}

async function createUser(payload: UserUncheckedCreateInput) {
    return prisma.user.create({
        data: payload
    })
}

async function updateUser(payload: UserUpdateInput, condition: UserWhereUniqueInput) {
    return prisma.user.update({
        where: condition,
        data: payload
    })
}

async function deletingUser(payload: any) {
    return prisma.user.delete({
        where: payload
    })
}

async function getUserPermission(role_id: number) {
    return prisma.rolePermission.findMany({
        where: {
            role_id
        },
        select: {
            menu_id: true,
            menu: {
                select: {
                    alias: true
                }
            },
            action: true,
        }
    })
}

export {
    findUsersWithCondition,
    findAllUsersWithCondition,
    findUserByIdentifier,
    findExistIdentifier,
    createUser,
    updateUser,
    getUserPermission,
    findUser,
    findUserDetail,
    deletingUser
}