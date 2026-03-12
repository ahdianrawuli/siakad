import { GuardianRelationshipType, StudentClassStatusEnum, Education, StudentStatus } from "../generated/client";
import { createStudentParent, findParentssWithCondition, groupByParentField } from "../models/parent.model";
import { createStudentGuardian, findStudentParent } from "../models/student.model";
import { NullishString } from "../types/app.types";
import { ParentWhereInput, StudentGuardianInclude, StudentGuardianWhereInput, ParentScalarFieldEnum } from "../types/prisma.types";
import HttpError from "../utils/error-handler.utils";
import {
    generateOrderBy,
    generateOrderByRelation,
    generatePagination,
    generateTotalPage,
    parseEnumFieldFilter,
    parseEnumRelationFilter,
    parseStringListFilter,
} from "../utils/general.utils";
import { ParentListSchema, ParentGroupBySchema } from "../validations/parent.schema";
import { CreateGuardianSchema, CreateGuardianStandAloneSchema } from "../validations/student.schema";
import { mappingRegion } from "../utils/mapping.utils"

async function getList(params: ParentListSchema): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        schoolid,
        classid,
        relation,
        education,
        job,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort, 'parent.name', 'asc')

    let queryParent: Record<string, any> =
        parseEnumFieldFilter(relation, GuardianRelationshipType, "relationship")
        || { is_guardian: true };

    const educationFilter = parseEnumRelationFilter(education, Education, "parent", "education");
    queryParent = { ...queryParent, ...educationFilter };

    const jobFilter = parseStringListFilter(job, "job");
    if (jobFilter) {
        queryParent.parent = { ...(queryParent.parent || {}), ...jobFilter };
    }

    const where: StudentGuardianWhereInput = {
        ...queryParent,
        ...(search && {
            parent: {
                name: {
                    contains: search,
                    mode: 'insensitive',
                },
            }
        }),
        student: {
            school_id: schoolid,
            status: {
                not: StudentStatus.REGISTERED
            },
            ... (classid && {
                student_class: {
                    some: {
                        class_id: classid,
                        status: StudentClassStatusEnum.ACTIVE
                    }
                }
            })
        },
    };

    const include: StudentGuardianInclude = {
        parent: true,
        student: {
            select: {
                name: true,
                nisn: true,
            }
        }
    }

    let [count, guardians] = await findParentssWithCondition(where, qSort, pagination, include)

    const items = await Promise.all(
        (guardians || []).map(async (guardian) => {
            const guardianRegion = await mappingRegion(guardian.parent);
            return {
                ...guardian,
                parent: guardianRegion,
                created_by: guardian.created_by,
            }
        })
    );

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

async function create(payload: CreateGuardianStandAloneSchema, user_id: NullishString): Promise<any> {
    const {
        is_guardian,
        relationship,
        relationship_title,
        name,
        nik,
        gender,
        job,
        income_per_month,
        education,
        address,
        province,
        city,
        district,
        village,
        postal_code,
        email,
        phone_number,
        phone_number_sec,
        student_id,
    } = payload

    const findOrder = await _validateDuplicateStudentParent(student_id, relationship, is_guardian);

    if (!findOrder) {
        throw new HttpError('The relationship is exist', 400)
    }

    if (!is_guardian && (relationship != GuardianRelationshipType.MOTHER && relationship != GuardianRelationshipType.FATHER)) {
        throw new HttpError('Selain hubungan Orang Tua, harus diatur sebagai Wali Siswa', 400)
    }

    const parent = await createStudentParent({
        nik,
        job,
        income_per_month,
        education,
        phone_number_sec,
        name,
        phone_number,
        gender,
        address,
        province,
        city,
        district,
        village,
        postal_code,
        email,
        created_by: user_id,
    })

    if (!parent) {
        throw new HttpError('Failed to create parent record', 500);
    }

    await createStudentGuardian({
        parent_id: parent.id,
        student_id: student_id,
        relationship: relationship,
        relationship_title: relationship_title,
        is_guardian: is_guardian,
    })

    return parent
}

async function groupBy(params: ParentGroupBySchema, school_id: string): Promise<any> {
    const { by } = params

    if (!by) {
        throw new HttpError("Field 'by' is required", 400)
    }

    const fields = by.split(",") as ParentScalarFieldEnum[]

    const condition: ParentWhereInput = {
        parent: {
            some: {
                student: {
                    school_id: school_id,
                }
            }
        },
    }

    const result = await groupByParentField(fields, condition)

    return result.map((item: any) => ({
        ...fields.reduce((acc, f) => {
            acc[f] = item[f];
            return acc;
        }, {} as Record<string, any>),
        total: item._count?._all ?? 0,
    }));
}

async function _validateDuplicateStudentParent(student_id: string, relationship: GuardianRelationshipType, is_guardian: boolean): Promise<boolean> {
    let parentQuery: StudentGuardianWhereInput = {
        relationship,
        student_id,
    }

    if (is_guardian) {
        parentQuery = {
            is_guardian,
            student_id,
        }
    }

    const studentParent = await findStudentParent(parentQuery)

    if (studentParent) return false

    return true
}

const parentService = {
    getList,
    create,
    groupBy,
}

export default parentService