import moment from 'moment'
import { PermissionAction, Prisma } from '../../src/generated/client'
import prisma from '../../src/utils/prisma.utils'
import bcrypt from 'bcrypt'

const CreatedBy = 'System'
const CreatedAt = moment().toISOString()

const MasterMenu: Prisma.MenuCreateInput[] = [
    {
        name: 'Home',
        alias: 'home',
        url: '/home',
        icon: '',
        order: 1,
        status: 1,
        created_at: moment().toISOString(),
        created_by: 'System',
    },
    {
        name: 'Siswa',
        alias: 'student-parent',
        icon: '',
        order: 2,
        status: 1,
        created_at: moment().toISOString(),
        created_by: 'System',
        children: {
            createMany: {
                data: [
                    {
                        name: 'Siswa',
                        alias: 'student',
                        url: '/student',
                        icon: '',
                        order: 1,
                        status: 1,
                        created_at: moment().toISOString(),
                        created_by: 'System',
                    },
                    {
                        name: 'Orang Tua / Wali',
                        alias: 'parent',
                        url: '/parent',
                        icon: '',
                        order: 2,
                        status: 1,
                        created_at: moment().toISOString(),
                        created_by: 'System',
                    },
                ]
            }
        }
    },
]

const MasterRole: Prisma.RoleCreateInput[] = [
    {
        name: 'Admin',
        school_id: '571a88ae-183c-4b97-abd7-53e85bc7a3ca',
        status: 1,
        created_at: moment().toISOString(),
        created_by: 'System',
    }
]

export async function userSeeder() {
    await Promise.all(
        MasterMenu.map(async (menu) => {
            await prisma.menu.upsert({
                where: {
                    alias: menu.alias
                },
                update: {},
                create: menu
            })
        })
    )

    const menus = await prisma.menu.findMany({
        where: {
            url: {
                not: null
            }
        }
    })

    const rolePermissionsPayloadNested = (
        await Promise.all(
            menus.map((menu: any) => {
                return Object.keys(PermissionAction).map((key) => ({
                    menu_id: menu.id,
                    action: key as PermissionAction,
                    created_by: CreatedBy
                }));
            })
        )
    );

    const rolePermissionsPayload = rolePermissionsPayloadNested.reduce(
        (acc, val) => acc.concat(val),
        [] as typeof rolePermissionsPayloadNested[number]
    );

    const role = await prisma.role.upsert({
        where: {
            id: 0
        },
        update: {},
        create: {
            name: 'Admin',
            school_id: '571a88ae-183c-4b97-abd7-53e85bc7a3ca',
            status: 1,
            created_at: moment().toISOString(),
            created_by: 'System',
            permission: {
                createMany: {
                    data: rolePermissionsPayload
                }
            }
        }
    })

    await prisma.user.upsert({
        where: {
            id: '571a88ae-183c-4b97-abd7-53e85bc7a3ca'
        },
        update: {},
        create: {
            username: 'admin',
            email: 'admin@gmail.com',
            phone_number: '+6281280646224',
            name: 'Andini',
            password: bcrypt.hashSync('12345678', Number(process.env.SALT)),
            phone_verified: true,
            email_verified: true,
            school_id: '571a88ae-183c-4b97-abd7-53e85bc7a3ca',
            entity: 'STAFF',
            entity_id: '0c8ed228-a410-45fd-b399-b2709d72e976',
            created_at: CreatedAt,
            created_by: CreatedBy,
            role_id: role.id,
            status: 1
        }
    })
}

userSeeder()