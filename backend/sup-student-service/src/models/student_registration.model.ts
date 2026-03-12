import prisma from '../utils/prisma.utils'
import {
    StudentRegistrationUncheckedCreateInput,
    StudentRegistrationOrderByWithRelationInput,
    StudentRegistrationWhereInput,
    StudentRegistrationUncheckedUpdateInput,
    StudentRegistrationWhereUniqueInput,
    StudentRegistrationInclude,
    StudentRegistrationScalarFieldEnum,
    StudentRegistrationGroupByOutputType
} from '../types/prisma.types'

async function findStudentRegistrationsWithCondition(
    condition: StudentRegistrationWhereInput,
    include?: StudentRegistrationInclude,
    createdAtFilter?: any
): Promise<any> {
    const whereCondition: StudentRegistrationWhereInput = {
        ...condition,
        ...(createdAtFilter ? { created_at: createdAtFilter } : {})
    };

    return prisma.studentRegistration.findMany({
        where: whereCondition,
        include
    });
}

async function findStudentRegistration(condition: StudentRegistrationWhereInput, include?: StudentRegistrationInclude): Promise<any> {
    return prisma.studentRegistration.findFirst({
        where: condition,
        include
    })
}

async function createStudentRegistration(payload: StudentRegistrationUncheckedCreateInput) {
    return prisma.studentRegistration.create({
        data: payload
    })
}

async function findLastRegIdBySchool(schoolId: string, registrationPath: string): Promise<number | 1> {
    const lastRecord = await prisma.studentRegistration.findFirst({
        where: {
            school_id: schoolId,
            registration_path: registrationPath
        },
        orderBy: { reg_id: 'desc' },
        select: { reg_id: true }
    });

    return (lastRecord?.reg_id ?? 0) + 1;
}

async function updateStudentRegistrationModel(payload: StudentRegistrationUncheckedUpdateInput, condition: StudentRegistrationWhereUniqueInput) {
    return prisma.studentRegistration.update({
        data: payload,
        where: condition,
    })
}

async function updateStudentRegistrationsByPpdbId(ppdb_id: string, data: StudentRegistrationUncheckedUpdateInput): Promise<number> {
    const result = await prisma.studentRegistration.updateMany({
        where: { ppdb_id },
        data
    });

    return result.count; // jumlah record yang berhasil diupdate
}

async function countStudentRegistration(condition: StudentRegistrationWhereInput): Promise<any> {
    return prisma.studentRegistration.count({
        where: condition,
    })
}

async function countStudentsWithMinDocuments(minDocs: number = 3, condition: StudentRegistrationWhereInput = {}): Promise<number> {
    const studentIds = await prisma.studentRegistration.findMany({
        where: condition,
        select: { student_id: true },
    });

    if (studentIds.length === 0) return 0;
    const result = await prisma.studentDocument.groupBy({
        by: ["student_id"],
        _count: { student_id: true },
        where: {
            student_id: { in: studentIds.map(s => s.student_id) },
        },
        having: {
            student_id: {
                _count: {
                    gte: minDocs,
                },
            },
        },
    });

    return result.length;
}

async function countStudentRegistrationByDate(condition: StudentRegistrationWhereInput) {
    const result = await prisma.studentRegistration.groupBy({
        by: ["created_at"],
        where: condition,
        _count: {
            _all: true,
        },
        orderBy: {
            created_at: "asc",
        },
    });

    const grouped = result.reduce((acc, item) => {
        // tambahkan offset 7 jam (UTC+7)
        const localDate = new Date(item.created_at.getTime() + 7 * 60 * 60 * 1000);

        // ambil hanya tanggal (YYYY-MM-DD)
        const date = localDate.toISOString().split("T")[0];

        if (!acc[date]) acc[date] = 0;
        acc[date] += item._count._all;

        return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped).map(([date, count]) => ({
        date,
        count,
    }));
}

async function countStudentRegistrationByRegion(condition: any) {
    const studentIds = await prisma.studentRegistration.findMany({
        where: condition,
        select: {
            student_id: true,
        },
    });

    if (studentIds.length === 0) {
        return {
            by_province: [],
            by_city: [],
            by_district: [],
            by_village: []
        }
    }

    const studentIdList = studentIds.map(s => s.student_id)

    const groupBy = async (field: 'province' | 'city' | 'district' | 'village') => {
        const data = await prisma.student.groupBy({
            by: [field],
            where: { id: { in: studentIdList } },
            _count: { _all: true },
            orderBy: { _count: { id: 'desc' } },
        })

        const sorted = data.sort(
            (a, b) => (b._count?._all ?? 0) - (a._count?._all ?? 0)
        );

        const topFive = sorted.slice(0, 5);
        const others = sorted.slice(5);

        const othersTotal = others.reduce(
            (sum, item) => sum + (item._count?._all ?? 0),
            0
        );

        return data.map(item => ({
            [field]: item[field],
            count: item._count._all
        }))
    }

    const [by_province, by_city, by_district, by_village] = await Promise.all([
        groupBy('province'),
        groupBy('city'),
        groupBy('district'),
        groupBy('village')
    ])

    return {
        by_province,
        by_city,
        by_district,
        by_village
    }
}

async function countStudentRegistrationByParentOccupation(condition: any) {
    const studentIds = await prisma.studentRegistration.findMany({
        where: condition,
        select: {
            student_id: true,
        },
    });

    const ids = studentIds.map((item) => item.student_id);

    const result = await prisma.parent.groupBy({
        by: ["job"],
        where: {
            parent: {
                some: {
                    student_id: {
                        in: ids,
                    },
                },
            },
        },
        _count: {
            _all: true,
        },
    });

    return result
}

async function deleteStudentRegistrationModel(student_id: string, parentIds: any): Promise<any> {
    return await prisma.$transaction([
        prisma.registrationApproval.deleteMany({
            where: { student_id: student_id }
        }),
        prisma.studentRegistrationHistory.deleteMany({
            where: { student_id: student_id }
        }),
        prisma.studentDocument.deleteMany({
            where: { student_id: student_id }
        }),
        prisma.studentGuardian.deleteMany({
            where: { student_id: student_id }
        }),
        prisma.studentClass.deleteMany({
            where: { student_id: student_id }
        }),
        prisma.studentRegistration.deleteMany({
            where: { student_id: student_id }
        }),
        prisma.parent.deleteMany({
            where: { id: { in: parentIds } }
        }),
        prisma.student.delete({
            where: { id: student_id }
        })
    ]);
}

async function groupByField(
    fields: StudentRegistrationScalarFieldEnum[],
    condition: StudentRegistrationWhereInput = {}
): Promise<StudentRegistrationGroupByOutputType[]> {
    const result = await (prisma.studentRegistration.groupBy as any)({
        by: fields,
        where: condition,
        _count: {
            _all: true
        }
    });

    return result as StudentRegistrationGroupByOutputType[];
}

export {
    findStudentRegistrationsWithCondition,
    createStudentRegistration,
    findStudentRegistration,
    findLastRegIdBySchool,
    updateStudentRegistrationModel,
    updateStudentRegistrationsByPpdbId,
    countStudentRegistration,
    countStudentsWithMinDocuments,
    countStudentRegistrationByDate,
    countStudentRegistrationByRegion,
    countStudentRegistrationByParentOccupation,
    deleteStudentRegistrationModel,
    groupByField,
}