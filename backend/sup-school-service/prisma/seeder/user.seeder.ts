import moment from 'moment'
import { Gender, Prisma, StaffStatus } from '../../src/generated/client'
import prisma from '../../src/utils/prisma.utils'

const CreatedBy = 'System'
const CreatedAt = moment().toISOString()

const MasterSchool: Prisma.school_mastCreateInput = {
    id: '571a88ae-183c-4b97-abd7-53e85bc7a3ca',
    npsn: '673321452332',
    school_name: 'SMP Parahita',
    level: 'SMP',
    address: 'Jl. Mampang Prapatan Raya No. 40B',
    phone_primary: '0219090123',
    email: 'smpprahita@sch.id',
    created_at: CreatedAt,
    created_by: CreatedBy,
    classes: {
        createMany: {
            data: [
                {
                    class_name: 'VII A',
                    class_grade: 7,
                    created_at: CreatedAt,
                    created_by: CreatedBy,
                },
                {
                    class_name: 'VII B',
                    class_grade: 7,
                    created_at: CreatedAt,
                    created_by: CreatedBy,
                },
                {
                    class_name: 'VII C',
                    class_grade: 7,
                    created_at: CreatedAt,
                    created_by: CreatedBy,
                },
                {
                    class_name: 'VIII A',
                    class_grade: 8,
                    created_at: CreatedAt,
                    created_by: CreatedBy,
                },
                {
                    class_name: 'VIII B',
                    class_grade: 8,
                    created_at: CreatedAt,
                    created_by: CreatedBy,
                },
                {
                    class_name: 'VIII C',
                    class_grade: 8,
                    created_at: CreatedAt,
                    created_by: CreatedBy,
                },
                {
                    class_name: 'IX A',
                    class_grade: 9,
                    created_at: CreatedAt,
                    created_by: CreatedBy,
                },
                {
                    class_name: 'IX B',
                    class_grade: 9,
                    created_at: CreatedAt,
                    created_by: CreatedBy,
                },
            ]
        }
    }
}

export async function schoolSeeder() {
    await prisma.school_mast.upsert({
        where: {
            id: '571a88ae-183c-4b97-abd7-53e85bc7a3cb'
        },
        update: {},
        create: MasterSchool
    })

    await prisma.position.upsert({
        where: {
            id: 0
        },
        update: {},
        create: {
            position: 'Staff Tata Usaha',
            school_id: '571a88ae-183c-4b97-abd7-53e85bc7a3ca',
            created_at: CreatedAt,
            created_by: CreatedBy,
            staffs: {
                createMany: {
                    data: [
                        {
                            id: '0c8ed228-a410-45fd-b399-b2709d72e976',
                            school_id: '571a88ae-183c-4b97-abd7-53e85bc7a3ca',
                            nip: 'STFF-220909002',
                            name: 'Syaiful',
                            code: 'STFF-220909002',
                            dob: new Date('1990-01-15').toISOString(),
                            gender: Gender.LAKI_LAKI,
                            address: 'Jl. Klungkung No 2',
                            email: 'syaifuel@gmail.com',
                            phone_number: '081223454443',
                            join_date: new Date('2025-01-01').toISOString(),
                            status: StaffStatus.ACTIVE,
                            created_at: CreatedAt,
                            created_by: CreatedBy,
                        }
                    ]
                }
            }

        }
    })
}

schoolSeeder()