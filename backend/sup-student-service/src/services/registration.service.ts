import {
    GetListSchema,
    GuardianParentSchema,
    UpdateStudentRegistrationSchema,
    UpdatePpdbInfoStudentRegistrationsSchema,
    RegistrationApprovalSchema,
    RegistrationGroupBySchema
} from '../validations/registration.schema'
import {
    findGuardianWithCondition
} from '../models/registration.model'
import {
    findStudent,
    findAllStudentsWithCondition,
    updateStudent
} from '../models/student.model'
import {
    findStudentRegistrationsWithCondition,
    countStudentRegistration,
    countStudentsWithMinDocuments,
    countStudentRegistrationByDate,
    updateStudentRegistrationModel,
    updateStudentRegistrationsByPpdbId,
    countStudentRegistrationByRegion,
    countStudentRegistrationByParentOccupation,
    deleteStudentRegistrationModel,
    groupByField
} from '../models/student_registration.model'
import {
    findRegistrationsHistoriesWithCondition,
    createStudentRegistrationHistory
} from '../models/student_registration_history.model'
import {
    createRegistrationApproval
} from '../models/student_registration_approval.model'
import oldDataDeletedModel from "../models/old-data-deleted.model"
import {
    Prisma,
    DocumentValidateEnum,
    SRegHistoryChannels,
    SRegHistoryMethods,
    Gender,
} from '../generated/client'
import apiClient from "../utils/api-client.utils"
import HttpError from "../utils/error-handler.utils"
import { autoFitColumns } from '../utils/excel-auto-fit.utils'
import {
    generateOrderBy,
    generatePagination,
    generateRegistrationHistory,
    generateTotalPage,
    parseEnumFieldFilter,
    parseStringListFilter,
    parseEnumRelationFilter,
    parseStringRelationFilter,
    detectFileType,
    htmlToText,
    buildDateFilter,
} from "../utils/general.utils"
import {
    mappingRegion,
    mappingUsers,
    mappingRgistrationPath,
    studentGender,
    parentEducation,
    parentIncomeRange,
    parentOccupation,
    registerStatus,
    studentStatuses,
    _mappingProvince,
    _mappingCity,
    _mappingDistrict,
    _mappingVillage,
    mapStorageUrl,
    mapDocuments,
    mapStudentStorage,
} from "../utils/mapping.utils"
import { getRegionName } from "./mapping.serice"
import studentService from '../services/student.service';

import { getSchoolDetail, getSchoolPpdbActive } from './api-client/school.client'

import { StudentStatus, StudentRegisterStatus } from '../generated/client'
import {
    StudentRegistrationHistoryWhereInput,
    StudentWhereInput,
    StudentRegistrationScalarFieldEnum,
    StudentRegistrationWhereInput
} from '../types/prisma.types'
import ExcelJS from "exceljs";
import moment from "moment";

async function _mappingStudentRegion(student: any) {
    if (!student) return null;

    const studentWithRegion = await mappingRegion(student);

    const guardians = await Promise.all(
        (student.guardians || []).map(async (guardian: any) => {
            return {
                ...guardian,
                parent: await mappingRegion(guardian.parent),
            };
        })
    );

    return {
        ...studentWithRegion,
        guardians,
    };
}

async function _getAllStudents(params: GetListSchema, user_data: any): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        status,
        register_status,
        gender,
        school_origin,
        province,
        city,
        district,
        village,
        registration_path,
        invoice_status,
        source_data,
        ppdb_period_id
    } = params

    const qSort = generateOrderBy(sort)

    let queryRegistrations: StudentWhereInput;

    const schoolOriginFilter = parseStringListFilter(school_origin, "school_origin");
    if (schoolOriginFilter) {
        queryRegistrations = { ...schoolOriginFilter };
    }

    const sourceDataFilter = parseStringListFilter(source_data, "source_data");
    if (sourceDataFilter) {
        queryRegistrations = { ...queryRegistrations, ...sourceDataFilter };
    }

    const provinceFilter = parseStringListFilter(province, "province");
    if (provinceFilter) {
        queryRegistrations = { ...queryRegistrations, ...provinceFilter };
    }

    const cityFilter = parseStringListFilter(city, "city");
    if (cityFilter) {
        queryRegistrations = { ...queryRegistrations, ...cityFilter };
    }

    const districtFilter = parseStringListFilter(district, "district");
    if (districtFilter) {
        queryRegistrations = { ...queryRegistrations, ...districtFilter };
    }

    const villageFilter = parseStringListFilter(village, "village");
    if (villageFilter) {
        queryRegistrations = { ...queryRegistrations, ...villageFilter };
    }

    const genderFilter = parseEnumFieldFilter(gender, Gender, "gender");
    if (genderFilter)
        queryRegistrations = { ...queryRegistrations, ...genderFilter }

    const registrationPathFilter = parseStringRelationFilter(registration_path, 'registrations', 'registration_path')
    if (registrationPathFilter)
        queryRegistrations = { ...queryRegistrations, ...registrationPathFilter }

    const ppdbPeriodIdFilter = parseStringRelationFilter(ppdb_period_id, 'registrations', 'ppdb_period_id')
    if (ppdbPeriodIdFilter)
        queryRegistrations = { ...queryRegistrations, ...ppdbPeriodIdFilter}

    const where: StudentWhereInput = {
        ...queryRegistrations,
        ...(search && {
            OR: [
                {
                    name: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
                {
                    nisn: {
                        contains: search,
                    },
                },
                {
                    registrations: {
                        registration_number: {
                            contains: search,
                        },
                    },
                },
            ],
        }),
        ...(status && { status: status }),
        school_id: user_data.school_id,
    };

    const include = {
        guardians: {
            orderBy: { relationship: Prisma.SortOrder.asc },
            select: {
                id: true,
                relationship: true,
                is_guardian: true,
                parent: true
            },
        },
        registrations: {
            select: {
                registration_number: true,
                registration_path: true,
                test_location: true,
                // ppdb_info: true,
                ppdb_id: true,
                ppdb_period_id: true,
                admission_exam_info: true,
                admission_exam_card: true,
                status: true,
                is_document_validated: true,
                source: true,
                added_wa_group: true,
                document_reject_note: true,
                rejected_by: true,
                rejected_at: true,
                document: {
                    select: {
                        type: true,
                        url: true,
                        created_at: true
                    }
                }
            },
        },
    }

    const allStudents = await findAllStudentsWithCondition(where, qSort, include);

    const studentIds = allStudents.map(stud => stud.id);

    const invoiceResponse = await apiClient({
        method: 'GET', url: process.env.PAYMENT_SERVICE_HOST + `/invoice/batch`,
        payload: {
            student_ids: studentIds,
            payment_type: "PPDB",
            ...(invoice_status) ? { invoice_status: invoice_status } : {}
        }
    });

    const invoices = invoiceResponse.data || [];

    const invoiceMap = new Map();
    for (const inv of invoices) {
        invoiceMap.set(inv.student_id, inv);
    }

    const filteredStudents = allStudents.filter(student => {
        const invoice = invoiceMap.get(student.id);
        return invoice
    });

    return {
        students: filteredStudents,
        invoiceMap
    }
}

async function getLists(params: GetListSchema, user_data: any, token_access?: string): Promise<any> {
    const {
        page,
        limit
    } = params;

    const allStudents = await _getAllStudents(params, user_data);
    const filteredStudents = allStudents.students;

    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;

    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;

    const registrationPathhMap = await mappingRgistrationPath(user_data?.school_id)

    const paginatedItems = filteredStudents.slice(startIndex, endIndex);
    const mappedStudents = paginatedItems.map(mapStudentStorage)

    const mappingStudents = await Promise.all(
        (mappedStudents || []).map(async (mappedStudent: any) => {
            const studentWithRegion = await _mappingStudentRegion(mappedStudent);
            const reg = mappedStudent.registrations;

            let registrationPathLabel = "-";
            if (registrationPathhMap && registrationPathhMap[reg?.registration_path]) {
                registrationPathLabel = registrationPathhMap[reg.registration_path];
            }

            if (reg?.is_document_validated === DocumentValidateEnum.REJECTED && reg?.rejected_by) {
                const userRejected = await apiClient({
                    method: 'GET', url: process.env.USER_SERVICE_HOST + `/user/detail`,
                    payload: {
                        id: reg.rejected_by
                    },
                    headers: {
                        Authorization: token_access || ''
                    }
                });

                if (userRejected?.success) {
                    reg.rejected = {
                        name: userRejected?.data?.name,
                        at: reg?.rejected_at
                    }
                }
            }

            return {
                ...studentWithRegion,
                registrations: {
                    ...reg,
                    path: registrationPathLabel
                },
                status: studentStatuses(mappedStudent.status),
            };
        })
    );

    const items = mappingStudents.map(student => ({
        ...student,
        invoice: allStudents?.invoiceMap.get(student.id)
    }));

    return {
        item: items,
        meta: {
            page: pageNum,
            limit: limitNum,
            total_items: filteredStudents.length,
            total_page: Math.ceil(filteredStudents.length / limitNum)
        }
    };
}

async function getDetail(params: GuardianParentSchema): Promise<any> {
    const {
        guardian_id
    } = params

    const guardian = await findGuardianWithCondition({
        id: guardian_id
    }, {
        parent: true
    })

    let student = null
    if (guardian) {
        student = await findStudent(
            {
                id: guardian.student_id
            },
            {
                registrations: {
                    select: {
                        registration_number: true,
                        registration_path: true,
                        test_location: true,
                        admission_exam_info: true,
                        admission_exam_card: true,
                        status: true,
                        ppdb_id: true,
                        is_document_validated: true,
                        document_reject_note: true,
                        exam_status: true,
                        document: {
                            select: {
                                type: true,
                                url: true,
                                created_at: true
                            }
                        }
                    },
                },
                registration_history: {
                    select: {
                        title: true,
                        created_at: true
                    }
                },
                studentEntranceExam: true,
                guardians: {
                    select: {
                        parent: true
                    },
                    orderBy: {
                        relationship: 'asc'
                    }
                }
            }
        )
    }

    let MappingStudent = await _mappingStudentRegion(student)
    MappingStudent = await mapStudentStorage(MappingStudent)

    const { registrations, registration_history, ...studentData } = MappingStudent ?? {};

    const invoice = await apiClient({
        method: 'GET', url: process.env.PAYMENT_SERVICE_HOST + `/invoice/student/${studentData.id}`,
    });

    const ppdbInfo = (registrations?.ppdb_id) ? await apiClient({
        method: 'GET', url: process.env.SCHOOL_SERVICE_HOST + `/ppdb/internal/${registrations?.ppdb_id}`,
    }) : {};

    const registrationPath = await apiClient({
        method: 'GET', url: process.env.SCHOOL_SERVICE_HOST + `/school-registration-path/internal/detail/${registrations?.registration_path}`
    })

    if (registrationPath?.success) {
        registrations.path = {
            name: registrationPath?.data?.name,
            code: registrationPath?.data?.code,
        }
    }

    const {
        id,
        invoice_number,
        issue_date,
        due_date,
        status,
        paid_at,
        transaction_ref,
        total_amount,
        payment_type_id,
        description,
        created_at,
        virtual_account,
    } = invoice?.data ?? {};

    const result = {
        ...registrations,
        history: registration_history,
        student: studentData,
        guardian: guardian?.parent,
        ppdb: ppdbInfo?.data,
        invoice: invoice?.data
            ? {
                id,
                invoice_number,
                issue_date,
                due_date,
                status,
                paid_at,
                transaction_ref,
                total_amount,
                payment_type_id,
                description,
                created_at,
                virtual_account
            }
            : null,
    }

    return result
}

async function registrationSummary(school_id: string): Promise<any> {
    const result: any = {
        registration_count: 0,
        waiting_payment_count: 0,
        payment_validation_count: 0,
        document_upload_count: 0,
        document_validated_count: 0,
        paid_count: 0,
        created_count: [],
        weekly_summary: [],
        region_summary: {},
        occupations: []
    };

    const activePpdb = await getSchoolPpdbActive(school_id)

    if (!activePpdb) {
        return result
    }

    const start_period = activePpdb.in_period?.start_period;
    const end_period = activePpdb.in_period?.end_period;

    const [
        registrations,
        waiting_payments,
        payment_validations,
        document_upload_count,
        document_validated_count,
        paids,
        createds,
        weeklySummary,
        regionSummary,
        occupations,
    ] = await Promise.all([
        _getTotalRegistrationBySchool(school_id, activePpdb.id),
        _getTotalWaitingPaymentBySchool(school_id, activePpdb.id),
        _getTotalPaymentValidationBySchool(school_id, activePpdb.id),
        _getDocumentUploadBySchool(school_id, activePpdb.id),
        _getDocumentValidatedBySchool(school_id, activePpdb.id),
        _getTotalPaidBySchool(school_id, activePpdb.id),
        _getTotalRegistrationByCreatedAt(school_id, activePpdb.id),
        _getWeeklyRegistrationSummaryBySchool(school_id, activePpdb.id, start_period, end_period),
        _getTotalStudentByRegion(school_id),
        _getStudentRegistrationByParentOccupation(school_id)
    ])

    result.registration_count = registrations;
    result.waiting_payment_count = waiting_payments;
    result.payment_validation_count = payment_validations;
    result.document_upload_count = document_upload_count;
    result.document_validated_count = document_validated_count;
    result.paid_count = paids;
    result.created_count = createds;
    result.weekly_summary = weeklySummary;
    result.region_summary = regionSummary;
    result.occupations = occupations;

    return result
}

async function _getTotalRegistrationBySchool(school_id: string, ppdb_id: string) {
    return countStudentRegistration({
        school_id,
        ppdb_info: {
            path: ["id"],
            equals: ppdb_id
        }
    })
}

async function _getTotalWaitingPaymentBySchool(school_id: string, ppdb_id: string) {
    return countStudentRegistration({
        school_id,
        ppdb_info: {
            path: ["id"],
            equals: ppdb_id
        },
        status: StudentRegisterStatus.WAITING_PAYMENT
    })
}

async function _getTotalPaymentValidationBySchool(school_id: string, ppdb_id: string) {
    return countStudentRegistration({
        school_id,
        ppdb_info: {
            path: ["id"],
            equals: ppdb_id
        },
        status: StudentRegisterStatus.WAITING_PAYMENT_VALIDATION
    })
}

async function _getTotalPaidBySchool(school_id: string, ppdb_id: string) {
    return countStudentRegistration({
        school_id,
        ppdb_info: {
            path: ["id"],
            equals: ppdb_id
        },
        status: {
            in: [
                StudentRegisterStatus.STUDENT_VALIDATION,
                StudentRegisterStatus.SUCCESS
            ]
        }
    })
}

async function _getDocumentUploadBySchool(school_id: string, ppdb_id: string) {
    return countStudentsWithMinDocuments(4, {
        school_id,
        ppdb_info: {
            path: ["id"],
            equals: ppdb_id
        },
    })
}

async function _getDocumentValidatedBySchool(school_id: string, ppdb_id: string) {
    return countStudentRegistration({
        school_id,
        ppdb_info: {
            path: ["id"],
            equals: ppdb_id
        },
        is_document_validated: DocumentValidateEnum.APPROVED
    })
}

async function _getTotalRegistrationByCreatedAt(school_id: string, ppdb_id: string) {
    return countStudentRegistrationByDate({
        school_id,
        ppdb_info: {
            path: ["id"],
            equals: ppdb_id
        }
    })
}

async function _getWeeklyRegistrationSummaryBySchool(
    school_id: string,
    ppdb_id: string,
    start_periode: string,
    end_periode: string
): Promise<any[]> {
    const startUtc = moment.utc(start_periode ?? new Date()).startOf("isoWeek");
    const endUtc = moment.utc(end_periode ?? new Date()).endOf("isoWeek");
    const result: any[] = [];

    let current = startUtc.clone();

    while (current.isBefore(endUtc)) {
        const weekStart = current.clone();
        const weekEnd = current.clone().endOf("isoWeek");

        const count = await countStudentRegistration({
            school_id,
            ppdb_info: {
                path: ["id"],
                equals: ppdb_id,
            },
            created_at: {
                gte: weekStart.toDate(),
                lte: weekEnd.toDate(),
            },
        });

        result.push({
            week_start: weekStart.format("YYYY-MM-DD"),
            week_end: weekEnd.format("YYYY-MM-DD"),
            count,
        });

        current.add(1, "week");
    }

    return result;
}

async function _getTotalStudentByRegion(school_id: string) {
    const byRegion = await countStudentRegistrationByRegion({ school_id });

    const result: Record<string, any[]> = {};
    await Promise.all(
        Object.entries(byRegion).map(async ([field, region]) => {
            const sorted = region.sort((a, b) => (b.count ?? 0) - (a.count ?? 0));
            const topFive = sorted.slice(0, 5);
            const others = sorted.slice(5);
            const othersTotal = others.reduce((sum, item) => sum + (item.count ?? 0), 0);

            const type = field.replace('by_', '');

            const mappedItems = await Promise.all(
                topFive.map(async (item) => {
                    let name = item[type] ? await getRegionName(type, item[type] as string) : 'Unknown';
                    name = name ?? "Unknown"
                    return { ...item, name };
                })
            );

            if (othersTotal > 0) {
                mappedItems.push({
                    [type]: 'Others',
                    count: othersTotal,
                    name: 'LAINNYA',
                });
            }

            result[type] = mappedItems;
        })
    );

    return result
}

async function _getStudentRegistrationByParentOccupation(school_id: string) {
    const occupations = await countStudentRegistrationByParentOccupation({ school_id })

    return occupations.map((occupation) => ({
        job: occupation?.job,
        count: occupation?._count?._all
    }))
}

async function getRegistrationHistory(school_id: string, token_access: string): Promise<any> {
    const where: StudentRegistrationHistoryWhereInput = {
        school_id: school_id
    }

    const histories = await findRegistrationsHistoriesWithCondition(
        where,
        { created_at: 'desc' },
        {
            registration: {
                select: {
                    registration_number: true,
                }
            }
        }
    )

    const usersMap = await mappingUsers(token_access);

    const result = histories.map((item: any) => ({
        ...item,
        created: item.created_by ? usersMap[item.created_by]?.name ?? null : null,
    }));

    return result
}

async function updateStudentRegistration(payload: UpdateStudentRegistrationSchema, student_id: string, user_data: any): Promise<any> {
    const {
        user_id,
        school_id: user_school_id,
    } = user_data

    const selectedStudent = await findStudent({
        id: student_id
    })

    if (user_school_id && (!selectedStudent || selectedStudent.school_id !== user_school_id)) {
        throw new HttpError("Data siswa tidak ditemukan!", 400)
    }

    const updatedData: any = {
        updated_at: moment().format(),
        updated_by: user_id,
    };

    if (payload.validate_document !== undefined) {
        updatedData.is_document_validated = payload.validate_document;

        await createStudentRegistrationHistory({
            student_id: student_id,
            title: `Validasi Dokumen`,
            channel: SRegHistoryChannels.DOCUMENT,
            method: SRegHistoryMethods.APPROVAL,
            content: {
                subtitle: `Dokumen Berhasil di Validasi`,
                name: selectedStudent?.name,
                nisn: selectedStudent?.nisn
            },
            school_id: user_school_id
        })

        if (payload?.validate_document.toUpperCase() === 'APPROVED' && !selectedStudent?.photo) {
            await studentService.generateExamCard(student_id)
        }
    }

    if (payload.added_wa_group !== undefined)
        updatedData.added_wa_group = payload.added_wa_group;

    if (payload.document_reject_note !== undefined) {
        updatedData.document_reject_note = payload.document_reject_note;
        updatedData.rejected_by = user_id;
        updatedData.rejected_at = moment().format();

        const templateResp = await apiClient({
            method: 'GET',
            url: process.env.SCHOOL_SERVICE_HOST + `/template/internal/code/WA_REJECT_DOCUMENT`,
            payload: {
                school_id: user_school_id
            },
        })

        let template = templateResp?.data?.template
        template = htmlToText(template)

        await apiClient({
            method: 'POST',
            url: process.env.MASTER_SERVICE_HOST + '/wa',
            payload: {
                type: 'REJECTED_DOCUMENT',
                receiver: selectedStudent?.phone_number,
                message: template
                    .replace('[REJECT_NOTE]', payload.document_reject_note || '-')
            },
        })

        await createStudentRegistrationHistory({
            student_id: student_id,
            title: `Validasi Dokumen`,
            channel: SRegHistoryChannels.DOCUMENT,
            method: SRegHistoryMethods.APPROVAL,
            content: {
                subtitle: `Dokumen Direject`,
                name: selectedStudent?.name,
                nisn: selectedStudent?.nisn
            },
            school_id: user_school_id
        })
    }

    const update = updateStudentRegistrationModel(updatedData, {
        student_id
    })

    return update
}

async function deleteStudentRegistration(student_id: string, user_data: any): Promise<any> {
    const selectedStudent = await findStudent({
        id: student_id
    }, {
        guardians: {
            include: {
                parent: true
            },
            orderBy: {
                relationship: 'asc'
            }
        },
        registrations: true,
        registration_history: true,
        student_class: {
            select: {
                class_id: true,
                class_name: true,
                class_grade: true,
                class_program_study: true,
            }
        }
    })

    if (!selectedStudent) {
        throw new HttpError('Data siswa tidak ditemukan!', 400)
    }

    const parentIds = selectedStudent.guardians.map(
        (g: { parent: { id: string } }) => g.parent.id
    );

    await oldDataDeletedModel.create({
        channel: 'USER',
        data: selectedStudent,
        deleted_by: user_data?.user_id || null,
    })

    const deleteRegistration = await deleteStudentRegistrationModel(student_id, parentIds)

    return deleteRegistration;
}

async function UpdatePpdbInfo(payload: UpdatePpdbInfoStudentRegistrationsSchema): Promise<any> {
    const {
        ppdb_id,
        ppdb_info,
        admission_exam_info
    } = payload

    const updated = await updateStudentRegistrationsByPpdbId(ppdb_id, {
        ppdb_info: JSON.parse(ppdb_info),
        admission_exam_info: JSON.parse(admission_exam_info)
    })

    return updated
}

async function groupBy(params: RegistrationGroupBySchema, school_id: string): Promise<any> {
    const { by } = params

    if (!by) {
        throw new HttpError("Field 'by' is required", 400)
    }

    const fields = by.split(",") as StudentRegistrationScalarFieldEnum[]

    const condition: StudentRegistrationWhereInput = {
        school_id: school_id,
    }

    const registrationPathMapping = await mappingRgistrationPath(school_id)
    const result = await Promise.all(
        fields.map(async (field) => {
            const res = await groupByField([field], condition);

            const data = await Promise.all(
                res.map(async (item: any) => {
                    return {
                        name: (field === 'registration_path' ? registrationPathMapping[item[field]]?.name : (item[field] ?? "UNKNOWN")),
                        value: item[field] ?? "UNKNOWN",
                        total: item._count?._all ?? 0,
                    };
                })
            );
            return { field, data };
        })
    );

    return result
}

// async function ExportData(params: any): Promise<ExcelJS.Workbook> {
async function ExportData(params: any): Promise<any> {
    const school = await getSchoolDetail(params.school_id);

    if (!school?.data) {
        throw new HttpError("Sekolah tidak ditemukan!", 404);
    }

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Data Registrasi Santri");

    worksheet.getRow(1).values = [
        "No",
        "INFORMASI SANTRI",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "INFORMASI AYAH",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "INFORMASI IBU",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "",
        "INFORMASI PENDIDIKAN & PENDAFTARAN",
        "",
        "",
        "",
        "",
        "",
        "",
        "INFORMASI SAUDARA",
        "",
        "Nomor VA"
    ];

    worksheet.getRow(2).values = [
        "",
        "Nama",
        "NIK",
        "No KK",
        "NISN",
        "Jenis Kelamin",
        "Tempat Lahir",
        "Tanggal Lahir",
        "Alamat",
        "Provinsi",
        "Kota / Kabupaten",
        "Kecamatan",
        "Kelurahan",
        "Kode Pos",
        "Handphone",
        "Foto",
        "Anak ke-",
        "Jumlah Saudara",
        "Nama",
        "NIK",
        "Handphone",
        "E-mail",
        "Tempat Lahir",
        "Tanggal Lahir",
        "Alamat",
        "Provinsi",
        "Kota / Kabupaten",
        "Kecamatan",
        "Kelurahan",
        "Kode Pos",
        "Pendidikan",
        "Pekerjaan",
        "Penghasilan (bulanan)",
        "Nama",
        "NIK",
        "Handphone",
        "E-mail",
        "Tempat Lahir",
        "Tanggal Lahir",
        "Alamat",
        "Provinsi",
        "Kota / Kabupaten",
        "Kecamatan",
        "Kelurahan",
        "Kode Pos",
        "Pendidikan",
        "Pekerjaan",
        "Penghasilan (bulanan)",
        "Nomor Registrasi",
        "Asal Sekolah",
        "NPSN Sekolah",
        "Tahun Masuk",
        "Jalur Pendaftaran",
        "Lokasi Ujian",
        "Sumber Info",
        "Nama Saudara",
        "Kelas Saudara",
        ""
    ];

    worksheet.mergeCells(1, 1, 2, 1);
    worksheet.mergeCells(1, 2, 1, 18);
    worksheet.mergeCells(1, 19, 1, 33);
    worksheet.mergeCells(1, 34, 1, 48);
    worksheet.mergeCells(1, 49, 1, 55);
    worksheet.mergeCells(1, 56, 1, 57);
    worksheet.mergeCells(1, 58, 2, 58);


    // ====== SET ALIGNMENT UNTUK HEADER ======
    [1, 2].forEach((rowNumber) => {
        const row = worksheet.getRow(rowNumber);
        row.eachCell((cell) => {
            cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
            cell.font = { bold: true, size: 13 };
            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" }
            };
        });
        row.height = 28.35
    });

    // ====== Set width (optional) ======
    worksheet.columns = [
        { key: "number", width: 2 },
        { key: "name", width: 25 },
        { key: "nik", width: 15 },
        { key: "no_kk", width: 15 },
        { key: "nisn", width: 15 },
        { key: "gender", width: 20 },
        { key: "place_of_birth", width: 10 },
        { key: "date_of_birth", width: 5 },
        { key: "address", width: 20 },
        { key: "province" },
        { key: "city" },
        { key: "district" },
        { key: "village" },
        { key: "postal_code" },
        { key: "phone_number", width: 25 },
        { key: "photo", width: 15 },
        { key: "birth_order", width: 5 },
        { key: "number_of_siblings", width: 5 },
        { key: "father_name" },
        { key: "father_nik" },
        { key: "father_phone_number" },
        { key: "father_email" },
        { key: "father_place_of_birth" },
        { key: "father_date_of_birth" },
        { key: "father_address", width: 20 },
        { key: "father_province" },
        { key: "father_city" },
        { key: "father_district" },
        { key: "father_village" },
        { key: "father_postal_code" },
        { key: "father_education" },
        { key: "father_job" },
        { key: "father_income_per_month" },
        { key: "mother_name" },
        { key: "mother_nik" },
        { key: "mother_phone_number" },
        { key: "mother_email" },
        { key: "mother_place_of_birth" },
        { key: "mother_date_of_birth" },
        { key: "mother_address", width: 20 },
        { key: "mother_province" },
        { key: "mother_city" },
        { key: "mother_district" },
        { key: "mother_village" },
        { key: "mother_postal_code" },
        { key: "mother_education" },
        { key: "mother_job" },
        { key: "mother_income_per_month" },
        { key: "registration_number" },
        { key: "school_origin" },
        { key: "school_origin_npsn" },
        { key: "entry_year" },
        { key: "registration_path" },
        { key: "test_location" },
        { key: "source" },
        { key: "sibling_name" },
        { key: "sibling_level" },
        { key: "va_number", width: 20 },
    ];

    const paramsForGetAllStudents = {
        status: StudentStatus.REGISTERED,
        sort: 'name:asc'
    };

    const allStudents = await _getAllStudents(paramsForGetAllStudents, { school_id: school.data.id });
    const filteredStudents = allStudents.students;

    const mappingStudents = await Promise.all(
        (filteredStudents || []).map(async (pageItems: any) => {
            const studentWithRegion = await _mappingStudentRegion(pageItems);

            return {
                ...studentWithRegion,
                status: studentStatuses(pageItems.status),
            };
        })
    );

    const students = mappingStudents.map(student => ({
        ...student,
        invoice: allStudents?.invoiceMap.get(student.id)
    }));

    const KEYS = ["number", "gender", "date_of_birth", "address", "father_address", "mother_address", "school_origin"] as const;

    students.forEach((student: any, key: any) => {
        const registration = student.registrations || {};

        const studentInfo: Record<string, any> = {
            number: key + 1,
            name: student.name,
            nik: student.nik || "-",
            no_kk: student.no_kk || "-",
            nisn: student.nisn || "-",
            gender: student.gender
                ? studentGender[student.gender as keyof typeof studentGender]
                : "",
            place_of_birth: student.place_of_birth || "-",
            date_of_birth: student.date_of_birth ? new Date(student.date_of_birth).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
            }) : "-",
            address: student?.address || "-",
            province: student?.province?.name || "-",
            city: student.city?.name || "-",
            district: student.district?.name || "-",
            village: student.village?.name || "-",
            postal_code: student.postal_code,
            phone_number: student.phone_number || "-",
            photo: student.photo || "-",
            birth_order: student.birth_order || "-",
            number_of_siblings: student.number_of_siblings || "-",
            father_name: student?.guardians?.[0]?.parent?.name || "-",
            father_nik: student?.guardians?.[0]?.parent?.nik || "-",
            father_phone_number: student?.guardians?.[0]?.parent?.phone_number || "-",
            father_email: student?.guardians?.[0]?.parent?.email || "-",
            father_place_of_birth: student?.guardians?.[0]?.parent?.place_of_birth || "-",
            father_date_of_birth: student?.guardians?.[0]?.parent?.date_of_birth ? new Date(student?.guardians?.[0]?.parent?.date_of_birth).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
            }) : "-",
            father_address: student?.guardians?.[0]?.parent?.address || "-",
            father_province: student?.guardians?.[0]?.parent?.province?.name || "-",
            father_city: student?.guardians?.[0]?.parent?.city?.name || "-",
            father_district: student?.guardians?.[0]?.parent?.district?.name || "-",
            father_village: student?.guardians?.[0]?.parent?.village?.name || "-",
            father_postal_code: student?.guardians?.[0]?.parent?.postal_code || "-",
            father_education: student?.guardians?.[0]?.parent?.education ? parentEducation[student?.guardians?.[0]?.parent?.education as keyof typeof parentEducation] : "-",
            father_job: student?.guardians?.[0]?.parent?.job ? parentOccupation[student?.guardians?.[0]?.parent?.job as keyof typeof parentOccupation] : "-",
            father_income_per_month: student?.guardians?.[0]?.parent?.income_per_month ? parentIncomeRange[student?.guardians?.[0]?.parent?.income_per_month as keyof typeof parentIncomeRange] : "-",
            mother_name: student?.guardians?.[1]?.parent?.name || "-",
            mother_nik: student?.guardians?.[1]?.parent?.nik || "-",
            mother_phone_number: student?.guardians?.[1]?.parent?.phone_number || "-",
            mother_email: student?.guardians?.[1]?.parent?.email || "-",
            mother_place_of_birth: student?.guardians?.[1]?.parent?.place_of_birth || "-",
            mother_date_of_birth: student?.guardians?.[1]?.parent?.date_of_birth ? new Date(student?.guardians?.[1]?.parent?.date_of_birth).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
            }) : "-",
            mother_address: student?.guardians?.[1]?.parent?.address || "-",
            mother_province: student?.guardians?.[1]?.parent?.province?.name || "-",
            mother_city: student?.guardians?.[1]?.parent?.city?.name || "-",
            mother_district: student?.guardians?.[1]?.parent?.district?.name || "-",
            mother_village: student?.guardians?.[1]?.parent?.village?.name || "-",
            mother_postal_code: student?.guardians?.[1]?.parent?.postal_code || "-",
            mother_education: student?.guardians?.[1]?.parent?.education ? parentEducation[student?.guardians?.[1]?.parent?.education as keyof typeof parentEducation] : "-",
            mother_job: student?.guardians?.[1]?.parent?.job ? parentOccupation[student?.guardians?.[1]?.parent?.job as keyof typeof parentOccupation] : "-",
            mother_income_per_month: student?.guardians?.[1]?.parent?.income_per_month ? parentIncomeRange[student?.guardians?.[1]?.parent?.income_per_month as keyof typeof parentIncomeRange] : "-",
            registration_number: registration.registration_number || "",
            school_origin: student.school_origin || "-",
            school_origin_npsn: student?.school_origin_npsn || "-",
            entry_year: student.entry_year || "-",
            registration_path: registration?.path?.name || "-",
            test_location: registration.test_location || "-",
            source: registration?.source || "-",
            sibling_name: student?.siblings_student?.[0]?.name || "-",
            sibling_level: student?.siblings_student?.[0]?.level || "-",
            va_number: student?.invoice?.virtual_account?.[0]?.va_number || "-",
            // payment_status: registration.status
            //     ? registerStatus[registration.status as keyof typeof registerStatus]
            //     : "",
            // is_document_validated: registration.is_document_validated || "-",
            // status: studentStatuses(student?.status) || "-",
        };

        const row = worksheet.addRow(studentInfo);

        KEYS.forEach((key) => {
            const column = worksheet.getColumn(key);
            if (!column || !column.number) return;

            const cell = row.getCell(column.number);
            cell.alignment = {
                wrapText: true,
                vertical: "middle",
                horizontal: (key === "address" || key === "father_address" || key === "mother_address") ? "left" : "center",
            };
        });

        const maxLines = Math.max(
            ...KEYS.map((key) => {
                const txt = studentInfo[key as string];
                if (!txt) return 1;
                return txt.toString().split("\n").length || 1;
            }),
            1
        );
        row.height = 18 * maxLines;
    });

    worksheet.eachRow((row: ExcelJS.Row) => {
        row.eachCell((cell: ExcelJS.Cell) => {
            cell.alignment = {
                ...cell.alignment,
                vertical: "middle"
            };
            cell.border = {
                top: { style: "thin" },
                left: { style: "thin" },
                bottom: { style: "thin" },
                right: { style: "thin" }
            }
        });
    });

    autoFitColumns(worksheet, { minWidth: 5, maxWidth: 60, padding: 2 });

    return workbook;
}

async function ApproveRegistration(payload: RegistrationApprovalSchema, user_data: any): Promise<any> {
    const {
        student_id,
        status,
        decree,
        notes
    } = payload;

    const selectedStudent = await findStudent({
        id: student_id
    })

    if (!selectedStudent) {
        throw new HttpError("Data siswa tidak ditemukan!", 400)
    }

    type PayloadUpload =
        | { type: string; image: string }
        | { type: string; file: string };

    const uploadType = 'registration/decree';
    let moduleUrlUpload = '/image/single';
    let payloadUpload: PayloadUpload = {
        type: uploadType,
        image: decree
    }
    if (detectFileType(decree) === 'PDF') {
        moduleUrlUpload = '/file/single';
        payloadUpload = {
            type: uploadType,
            file: decree
        };
    }

    const UploadDoc = await apiClient({
        method: 'POST',
        url: process.env.MASTER_SERVICE_HOST + moduleUrlUpload,
        payload: payloadUpload
    })

    if (!UploadDoc.success) {
        throw new HttpError("Gagal mengunggah surat keputusan.", 500)
    }

    const decreeUrl = UploadDoc?.data?.url || "";

    await studentService.UpdateRegistrationStatus({
        register_status: StudentRegisterStatus.SUCCESS
    }, student_id, user_data);

    await studentService.update({
        status: StudentStatus.ACTIVE
    }, student_id, user_data)

    const approval = await createRegistrationApproval({
        student_id,
        status,
        decree: decreeUrl,
        notes,
    })

    return approval
}

async function getTotalRegistrationByPpdb(ppdb_id: string, school_id: string): Promise<any> {
    return await countStudentRegistration({
        school_id,
        ppdb_id
    })
}

async function changeGCStorageName(): Promise<any> {
    const condition: StudentWhereInput = {
        photo: {
            not: null
        }
    }
    const allStudents = await findAllStudentsWithCondition(condition);

    allStudents.forEach(async (student) => {
        const photo = student?.photo.split('/')
        const newPhoto = photo.slice('-1')[0]

        await updateStudent({
            photo: newPhoto
        }, {
            id: student?.id
        })
    })
}

const registrationService = {
    getLists,
    getDetail,
    registrationSummary,
    getRegistrationHistory,
    updateStudentRegistration,
    deleteStudentRegistration,
    UpdatePpdbInfo,
    groupBy,
    ExportData,
    ApproveRegistration,
    getTotalRegistrationByPpdb,
    changeGCStorageName
}

export default registrationService