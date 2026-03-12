import {
    ActivationSchema,
    CreateGuardianSchema,
    CreateSchema,
    GetListSchema,
    RegistrationStatusUpdateSchema,
    StudentClassAddSchema,
    UpdateSchema,
    StudentGroupBySchema,
    UpdateRegistrationSchema,
    UpdateGuardianRegister
} from "../validations/student.schema"

import {
    createGuardian,
    createStudent,
    createStudentClass,
    createStudentGuardian,
    findStudent,
    findStudentsWithCondition,
    findAllStudentsWithCondition,
    updateStudent,
    groupByField,
    updateGuardian
} from "../models/student.model"
import {
    generateOrderBy,
    generatePagination,
    generateRegistrationHistory,
    generateTotalPage,
    parseEnumFieldFilter,
    parseStringListFilter,
    parseEnumRelationFilter,
    parseStringRelationFilter,
    validatePhoneNumber,
} from "../utils/general.utils"
import {
    NullableJsonField,
    StudentRegistrationHistoryWhereInput,
    StudentUncheckedUpdateInput,
    StudentWhereInput,
    StudentScalarFieldEnum
} from "../types/prisma.types"
import {
    mappingRegion,
    studentStatuses,
    studentGender,
    mappingRgistrationPath,
    _mappingProvince,
    _mappingCity,
    _mappingDistrict,
    _mappingVillage,
    _mappingStudentRegion,
    mapStudentStorage
} from "../utils/mapping.utils"
import HttpError from "../utils/error-handler.utils"
import moment from "moment"
import { CreateUserPayload, NullableString, NullishString, OptionalString } from "../types/app.types"
import { StudentRegisterStatus, StudentStatus, Gender, SRegHistoryChannels, DocumentValidateEnum, ParentIncomeRanges, SRegHistoryMethods } from "../generated/client"
import { createStudentRegistration, findLastRegIdBySchool, findStudentRegistration, updateStudentRegistrationModel } from "../models/student_registration.model"
import { createStudentRegistrationHistory, findStudentRegistrationHistorysWithCondition } from "../models/student_registration_history.model"
import apiClient from "../utils/api-client.utils"
import { ExamCardPayload, generatePDF, generatePdfFormData } from "../utils/generator.utils"
import { getSchoolDetail, getSchoolPpdbById } from "./api-client/school.client"
import { uploadFile } from "./api-client/master.client"
// @ts-ignore
import 'moment/locale/id';
import { getRegionName } from "./mapping.serice";
import { id } from "zod/v4/locales"

async function getList(params: GetListSchema, school_id: string): Promise<any> {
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
        source_data
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    let queryStudent: StudentWhereInput;
    let queryRegisterStatus: StudentWhereInput;

    const schoolOriginFilter = parseStringListFilter(school_origin, "school_origin");
    if (schoolOriginFilter) {
        queryStudent = { ...schoolOriginFilter };
    }

    const sourceDataFilter = parseStringListFilter(source_data, "source_data");
    if (sourceDataFilter) {
        queryStudent = { ...queryStudent, ...sourceDataFilter };
    }

    const provinceFilter = parseStringListFilter(province, "province");
    if (provinceFilter) {
        queryStudent = { ...queryStudent, ...provinceFilter };
    }

    const cityFilter = parseStringListFilter(city, "city");
    if (cityFilter) {
        queryStudent = { ...queryStudent, ...cityFilter };
    }

    const districtFilter = parseStringListFilter(district, "district");
    if (districtFilter) {
        queryStudent = { ...queryStudent, ...districtFilter };
    }

    const villageFilter = parseStringListFilter(village, "village");
    if (villageFilter) {
        queryStudent = { ...queryStudent, ...villageFilter };
    }

    const genderFilter = parseEnumFieldFilter(gender, Gender, "gender");
    if (genderFilter)
        queryStudent = { ...queryStudent, ...genderFilter }

    const registrationPathFilter = parseStringRelationFilter(registration_path, 'registrations', 'registration_path')
    if (registrationPathFilter)
        queryStudent = { ...queryStudent, ...registrationPathFilter }

    if (register_status) {
        const arrSelectedRegisterStatus = register_status.split(",");
        if (arrSelectedRegisterStatus.length > 0) {
            const arrRegisterStatus = arrSelectedRegisterStatus.reduce<string[]>((acc, el) => {
                const formatted = el.toUpperCase() as keyof typeof StudentRegisterStatus;

                if (StudentRegisterStatus[formatted]) {
                    acc.push(formatted);
                }

                return acc;
            }, []);

            queryRegisterStatus = {
                registrations: {
                    status: {
                        in: arrRegisterStatus as StudentRegisterStatus[]
                    }
                }
            }
        }
    }

    const where: StudentWhereInput = {
        ...queryStudent,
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
            ],
        }),
        ...(status && { status: status }),
        school_id,
    };

    const include = {
        guardians: {
            select: {
                relationship: true,
                is_guardian: true,
                parent: {
                    select: {
                        name: true,
                        nik: true,
                        gender: true,
                        phone_number: true
                    }
                }
            },
        },
        registrations: {
            select: {
                registration_number: true,
                registration_path: true,
                test_location: true,
                ppdb_info: true,
                admission_exam_info: true,
                admission_exam_card: true,
                status: true,
                is_document_validated: true,
                source: true,
                added_wa_group: true,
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

    let [count, students] = await findStudentsWithCondition(where, qSort, pagination, include)

    const mappedStudents = students.map(mapStudentStorage)
    const items = await Promise.all(
        (mappedStudents || []).map(async (student) => {
            const studentWithRegion = await _mappingStudentRegion(student);

            let invoice: any = null;
            if (student.status === StudentStatus.REGISTERED) {
                const response = await apiClient({
                    method: 'GET',
                    url: process.env.PAYMENT_SERVICE_HOST + `/invoice/student/${student.id}`,
                })

                if (response?.success) {
                    invoice = response.data;
                }
            }

            return {
                ...studentWithRegion,
                created_by: student.created_by,
                status: studentStatuses(student.status),
                ...(invoice ? { invoice } : {}),
            };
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

async function getStudentDetail(id: string): Promise<any> {
    const student = await findStudent({
        id
    }, {
        guardians: {
            include: {
                parent: true
            },
            orderBy: {
                relationship: 'asc'
            }
        },
        student_class: {
            select: {
                class_id: true,
                class_name: true,
                class_grade: true,
                class_program_study: true,
            }
        },
        registrations: true
    })

    let detail = await _mappingStudentRegion(student)
    detail = await mapStudentStorage(detail)

    return detail
}

async function getRegistrationStatusDetail(identifier: string) {
    let student = await findStudent(
        {
            deleted_at: null,
            OR: [
                {
                    nisn: {
                        equals: identifier,
                        mode: 'insensitive'
                    },

                },
                {
                    registrations: {
                        registration_number: {
                            equals: identifier,
                            mode: 'insensitive'
                        }
                    }
                }
            ]
        },
        {
            registrations: {
                select: {
                    registration_number: true,
                    status: true
                }
            }
        }
    );

    return student
}

async function findById(id: string): Promise<any> {
    return findStudent({
        id
    })
}

async function create(payload: CreateSchema, user_id: NullishString, sourceData?: string): Promise<any> {
    const {
        ppdb_id,
        ppdb_period_id,
        nik,
        no_kk,
        name,
        nisn,
        phone_number,
        photo,
        gender,
        date_of_birth,
        place_of_birth,
        birth_order,
        number_of_siblings,
        sibling_student,
        address,
        province,
        city,
        district,
        village,
        postal_code,
        email,
        religion,
        entry_year,
        school_id,
        school_origin,
        school_origin_npsn,
        registration_path,
        test_location,
        source,
        guardian_info,
    } = payload

    console.log('[CREATE REGISTER STUDENT] PPDB ID : ', ppdb_id)
    console.log('[CREATE REGISTER STUDENT] PPDB PERIOD ID : ', ppdb_period_id)

    const ppdbInfo = await getSchoolPpdbById(ppdb_id, user_id || 'System')
    if (!ppdbInfo?.success || !ppdbInfo?.data) throw new HttpError('Invalid selected PPDB', 400)
    if (!ppdbInfo?.data?.in_period) throw new HttpError('No registration periode active right now', 400)

    const findOrder = await _validateDuplicateStudent(nisn, school_id);

    if (findOrder) {
        throw new HttpError('NISN sudah terdaftar! Mohon periksa kembali', 400)
    }

    let siblingStudent: NullableJsonField = []
    if (sibling_student && sibling_student.length > 0) {
        siblingStudent = sibling_student
    }

    const student = await createStudent({
        nik,
        no_kk,
        name,
        nisn,
        phone_number,
        photo,
        gender,
        date_of_birth,
        place_of_birth,
        birth_order,
        number_of_siblings,
        siblings_student: siblingStudent,
        address,
        province,
        city,
        district,
        village,
        postal_code,
        email,
        religion,
        entry_year,
        school_id,
        school_origin,
        school_origin_npsn,
        status: StudentStatus.REGISTERED,
        created_by: user_id,
    })

    if (!student) {
        throw new HttpError('Gagal menambahkan Siswa! Silahkan coba kembali beberapa saat lagi', 500);
    }

    const lastRegId = await findLastRegIdBySchool(school_id, registration_path)
    const getRegistrationPath = await mappingRgistrationPath(school_id)
    const regCode = getRegistrationPath[registration_path]?.code ?? "REG";

    const studentRegistration = await createStudentRegistration({
        reg_id: lastRegId,
        registration_number: `${regCode}-${String(lastRegId).padStart(4, '0')}`,
        school_id: school_id,
        student_id: student.id,
        ppdb_info: ppdbInfo?.data,
        ppdb_id: ppdbInfo?.data?.id,
        ppdb_period_id: ppdbInfo?.data?.in_period?.id,
        registration_path,
        test_location,
        source: source,
        status: StudentRegisterStatus.WAITING_PAYMENT,
        is_document_validated: DocumentValidateEnum.PENDING,
    })

    await createStudentRegistrationHistory({
        student_id: student.id,
        title: generateRegistrationHistory(StudentRegisterStatus.REGISTER),
        channel: SRegHistoryChannels.STUDENT,
        method: SRegHistoryMethods.REGISTRATION,
        content: {
            subtitle: "Pendaftaran Santri Baru",
            name: student?.name,
            nisn: student?.nisn
        },
        school_id: school_id,
        created_by: user_id,
    })

    if (guardian_info && guardian_info.length > 0) {
        guardian_info.forEach(async (guardian: CreateGuardianSchema) => {
            const studentGuardian = await createGuardian({
                name: guardian.name,
                nik: guardian.nik,
                gender: guardian.gender,
                education: guardian.education,
                job: guardian.job,
                income_per_month: guardian.income_per_month,
                phone_number: guardian.phone_number,
                phone_number_sec: guardian.phone_number_sec,
                address: guardian.address,
                province: guardian.province,
                city: guardian.city,
                district: guardian.district,
                village: guardian.village,
                date_of_birth: guardian.date_of_birth,
                place_of_birth: guardian.place_of_birth,
                postal_code: guardian.postal_code,
                email: guardian.email,
            })

            if (studentGuardian) {
                const insertedGuardian = await createStudentGuardian({
                    student_id: student.id,
                    parent_id: studentGuardian.id,
                    relationship: guardian.relationship,
                    relationship_title: guardian.relationship_title,
                    is_guardian: guardian.is_guardian,
                })

                if (guardian.is_guardian) {
                    // init guardian user
                    const userPayload: CreateUserPayload = {
                        email: guardian.email,
                        phone_number: student?.phone_number,
                        name: guardian.name,
                        entity: 'ORANG_TUA',
                        entity_id: String(insertedGuardian.id),
                        role_id: null,
                        school_id: school_id,
                    }

                    console.log('[CREATE REGISTER STUDENT] User Payload : ', JSON.stringify(userPayload))

                    const invoice = await generateRegistrationInv(student.id, school_id, ppdbInfo?.data, user_id || 'System', sourceData === 'IMPORT' ? 'manual' : undefined)
                    console.log('[CREATE REGISTER STUDENT] Invoice Response : ', JSON.stringify(invoice))

                    const userRegister = await apiClient({
                        method: 'POST',
                        url: process.env.USER_SERVICE_HOST + `/internal/user/register`,
                        payload: {
                            user: userPayload,
                            additional: {
                                template_code: 'WA_REGISTRATIONS',
                                data: {
                                    name: student.name,
                                    nisn: student.nisn,
                                    phone_number: student.phone_number
                                },
                                parent: {
                                    name: guardian.name,
                                    phone_number: guardian.phone_number,
                                },
                                registration: {
                                    number: studentRegistration.registration_number,
                                    created_at: studentRegistration?.created_at
                                },
                                virtual_account: invoice?.data?.virtual_account || null,
                            }
                        }
                    })
                    console.log('[CREATE REGISTER STUDENT] User Register Response : ', JSON.stringify(userRegister))

                    const notification = await apiClient({
                        method: 'POST',
                        url: process.env.MASTER_SERVICE_HOST + `/notification/send`,
                        payload: {
                            user_id_from: String(insertedGuardian.id),
                            user_entity_from: 'ORANG_TUA',
                            school_id: school_id,
                            type: 'FIREBASE',
                            channel: 'STUDENT',
                            method: 'REGISTRATION',
                            content: {
                                title: 'Pendaftaran Baru',
                                subtitle: 'Pendaftaran santri baru',
                                student: {
                                    id: student.id,
                                    name: student.name,
                                    nisn: student.nisn
                                }
                            }
                        }
                    })

                    console.log('[CREATE REGISTER STUDENT] Notification Response : ', JSON.stringify(notification))
                    await generateAdmissionExam(student.id, studentRegistration.id, ppdbInfo?.data, user_id || 'System')
                }
            }
        })
    }

    return student
}

async function generateRegistrationInv(student_id: string, school_id: string, ppdb_info: any, user_id: string, payment_type?: string): Promise<any> {
    const paymentTypeInfo = await apiClient({
        method: 'GET',
        url: process.env.PAYMENT_SERVICE_HOST + `/payment-type/internal/type/${school_id}/PPDB`,
        headers: {
            'user-id': user_id
        }
    })

    console.log('[generateRegistrationInv] Payment Type Info : ', JSON.stringify(paymentTypeInfo))

    console.log('[generateRegistrationInv] Payment Type : ', payment_type)
    console.log('[generateRegistrationInv] PPDB INFO : ', JSON.stringify(ppdb_info))
    const inv = await apiClient({
        method: 'POST',
        url: process.env.PAYMENT_SERVICE_HOST + `/invoice/internal`,
        payload: {
            student_id: student_id,
            issue_date: moment().toString(),
            due_date: moment().add(1, 'M').toString(),
            total_amount: Number(ppdb_info.in_period?.price) || null,
            payment_type_id: paymentTypeInfo?.data?.id,
            description: `${paymentTypeInfo?.description || 'PPDB'} ${ppdb_info.academic_year} - ${ppdb_info.in_period?.name}`,
            payment_type: payment_type ?? 'va'
        },
        headers: {
            'user-id': user_id
        }
    })

    console.log('[generateRegistrationInv] Invoice : ', JSON.stringify(inv))
    return inv
}

async function generateAdmissionExam(student_id: string, registration_id: number, ppdb_info: any, user_id: string): Promise<any> {
    const admissionExam = ppdb_info.in_period?.admission_test || null

    if (!admissionExam) return

    await updateStudentRegistrationModel({
        admission_exam_info: admissionExam
    }, {
        id: registration_id
    })

    return
}

async function generateExamCard(student_id: string): Promise<any> {
    const registrationInfo = await findStudentRegistration({
        student_id
    }, {
        student: true
    })

    if (!registrationInfo) return

    const registrationPath = await apiClient({
        method: 'GET', url: process.env.SCHOOL_SERVICE_HOST + `/school-registration-path/internal/detail/${registrationInfo?.registration_path}`
    })

    if (registrationPath?.success) {
        registrationInfo.path = {
            name: registrationPath?.data?.name,
            code: registrationPath?.data?.code,
        }
    }

    const studentInfo = registrationInfo.student
    const ppdbInfo = registrationInfo.ppdb_info
    console.log('STUDENT INFO : ', JSON.stringify(studentInfo))
    console.log('PPDB INFO : ', JSON.stringify(ppdbInfo))
    const ppdbExamInfo = ppdbInfo.in_period.admission_test
    const schoolInfo = await getSchoolDetail(studentInfo.school_id)

    if (!studentInfo?.photo) {
        throw new HttpError('Kartu Ujian hanya bisa digenerate saat santri sudah upload foto profile', 400)
    }
    if (registrationInfo.status !== StudentRegisterStatus.STUDENT_VALIDATION) {
        throw new HttpError('Kartu Ujian hanya bisa digenerate saat status pembayaran santri sudah di validasi', 400)
    }
    if (registrationInfo.is_document_validated !== DocumentValidateEnum.APPROVED) {
        throw new HttpError('Kartu Ujian hanya bisa digenerate saat dokumen santri sudah di validasi', 400)
    }

    moment.locale('id');
    const examDate = moment(ppdbExamInfo.date).format('dddd, D MMMM YYYY');
    const examCardPayload: ExamCardPayload = {
        academic_year: ppdbInfo.academic_year,
        registration_number: registrationInfo.registration_number,
        student_name: studentInfo.name,
        nisn: studentInfo.nisn,
        birth_place: studentInfo.place_of_birth,
        birth_date: moment(studentInfo.date_of_birth).format('D MMMM YYYY'),
        gender: studentGender[studentInfo.gender as Gender],
        // phone: studentInfo.phone_number,
        photo: studentInfo?.photo,
        school_level: schoolInfo.data.level,
        registration_path: registrationInfo.path.name,
        exam_date: examDate,
        exam_time: ppdbExamInfo.time,
        exam_location: registrationInfo.test_location,
        foundation_name: schoolInfo?.data?.foundation?.name,
        foundation_email: schoolInfo?.data?.foundation?.email,
        foundation_phone: schoolInfo?.data?.foundation?.phone_primary,
        school_address: schoolInfo?.data?.address + ", " + schoolInfo?.data?.village + ", " + schoolInfo?.data?.district + ", " + schoolInfo?.data?.city + ", " + schoolInfo?.data?.province + " - " + schoolInfo?.data?.postal_code,
        school_phone: schoolInfo?.data?.phone_primary
    }

    const examCardPdf = await generatePdfFormData(examCardPayload)

    const upload = await apiClient({
        method: "POST",
        url: process.env.MASTER_SERVICE_HOST + '/file/single-form',
        payload: examCardPdf,
        headers: examCardPdf.getHeaders(),
    });

    await updateStudentRegistrationModel({
        ...(upload?.data?.filename && {
            admission_exam_card: upload?.data?.filename
        })
    }, {
        student_id
    })

    return upload?.success ? upload?.data?.url : null
}

async function update(payload: UpdateSchema, student_id: string, user_data: any): Promise<any> {
    const {
        user_id,
        school_id: user_school_id,
    } = user_data

    const findStudent = await findById(student_id);
    if (user_school_id && (!findStudent || findStudent.school_id !== user_school_id)) {
        throw new HttpError('Data siswa tidak ditemukan', 400);
    }

    const allowedFields = [
        "nisn", "name", "phone_number", "photo", "gender", "date_of_birth",
        "place_of_birth", "address", "province", "city", "district",
        "village", "postal_code", "email", "religion", "entry_year", "status"
    ];

    let updateData: StudentUncheckedUpdateInput = {};
    if (payload.nisn) {
        const findOrder = await _validateDuplicateStudent(payload.nisn, user_school_id);
        if (findOrder) {
            throw new HttpError('NISN sudah terdaftar! Silahkan perika kembali', 400);
        }
        updateData.nisn = payload.nisn;
    }

    // Mapping semua allowed fields jika ada di payload
    for (const field of allowedFields) {
        if (payload[field as keyof UpdateSchema] !== undefined) {
            updateData[field as keyof StudentUncheckedUpdateInput] = payload[field as keyof UpdateSchema] as any;
        }
    }

    return updateStudent({
        ...updateData,
        updated_by: user_id,
    }, {
        id: student_id
    })
}

async function deleteStudent(id: string, user_id: string): Promise<any> {
    const selectedMenu = await findStudent({
        id
    });

    if (!selectedMenu) {
        throw new HttpError('Data siswa tidak ditemukan!', 400)
    }

    const deleteStudent = await updateStudent({
        deleted_at: moment().format(),
        deleted_by: user_id,
    }, {
        id
    })

    return {
        id: deleteStudent.id,
        deleted_at: deleteStudent.deleted_at,
        deleted_by: deleteStudent.deleted_by,
    }
}

async function UpdateRegistrationStatus(payload: RegistrationStatusUpdateSchema, student_id: string, user_data: any): Promise<any> {
    const {
        user_id,
        school_id: user_school_id,
    } = user_data
    const selectedStatus: StudentRegisterStatus | undefined = payload.register_status

    console.log('----- ** START UPDATE REGISTRATION STATUS ** ----');
    console.log('PAYLOAD : ', JSON.stringify(payload))
    console.log('SELECTED STATUS : ', JSON.stringify(selectedStatus))
    const selectedStudent = await findStudent({
        id: student_id
    })

    console.log('[UPDATE REGISTRATIONS STATUS] - SELECTED STUDENT : ', JSON.stringify(selectedStudent))

    if (user_school_id && (!selectedStudent || selectedStudent.school_id !== user_school_id)) {
        throw new HttpError("Data siswa tidak ditemukan!", 400)
    }

    // console.log('[UPDATE REGISTRATIONS STATUS] - IS SELECTED STATUS SAME PAYLOAD : ', selectedStatus === StudentRegisterStatus.STUDENT_VALIDATION)
    const updateRegStatus = await updateStudentRegistrationModel({
        status: selectedStatus
    }, {
        student_id
    })

    console.log('[UPDATE REGISTRATIONS STATUS] - UPDATE STUDENT REGISTRATIONS : ', JSON.stringify(updateRegStatus))

    let subtitle = ""
    let channel: SRegHistoryChannels = SRegHistoryChannels.STUDENT;
    let method: SRegHistoryMethods = SRegHistoryMethods.REGISTRATION;
    if (selectedStatus === StudentRegisterStatus.STUDENT_VALIDATION) {
        subtitle = "Pembayaran PBB diterima";
        channel = SRegHistoryChannels.PAYMENT;
        method = SRegHistoryMethods.APPROVAL;
    } else if (selectedStatus === StudentRegisterStatus.WAITING_PAYMENT_VALIDATION) {
        subtitle = "Pembayaaran telah dilakukan";
        channel = SRegHistoryChannels.PAYMENT;
        method = SRegHistoryMethods.RECEIVED;
    } else if (selectedStatus === StudentRegisterStatus.SUCCESS) {
        subtitle = "Siswa dinyatakan lulus";
        method = SRegHistoryMethods.APPROVAL;
    } else if (selectedStatus === StudentRegisterStatus.CANCELLED) {
        subtitle = "Siswa dinyatakan tidak lulus";
    }

    console.log('TITLE : ', generateRegistrationHistory(selectedStatus),)
    console.log('SUBTITLE : ', subtitle)
    console.log('CHANNEL : ', channel)
    console.log('METHOD : ', method)

    await createStudentRegistrationHistory({
        student_id,
        title: generateRegistrationHistory(selectedStatus),
        channel: channel,
        method: method,
        content: {
            subtitle: subtitle,
            name: selectedStudent?.name,
            nisn: selectedStudent?.nisn
        },
        school_id: selectedStudent.school_id,
        created_by: user_id,
    })

    let admissionExamCard = null
    if (selectedStatus === StudentRegisterStatus.STUDENT_VALIDATION && selectedStudent?.photo) {
        admissionExamCard = await generateExamCard(student_id)
    }
    console.log('ADMISSION EXAM CARD : ', admissionExamCard)

    if (admissionExamCard) {
        await updateStudentRegistrationModel({
            ...(admissionExamCard && {
                admission_exam_card: admissionExamCard
            })
        }, {
            student_id
        })
    }

    console.log('----- ** END UPDATE REGISTRATION STATUS ** ----');

    return updateRegStatus
}

async function GetRegistrationHistory(id: string): Promise<any> {
    const where: StudentRegistrationHistoryWhereInput = {
        student_id: id
    };

    let [count, histories] = await findStudentRegistrationHistorysWithCondition(where)

    const items = (histories || []).map((history) => ({
        ...history,
        created_by: history.created_by,
    }));

    return {
        item: items,
        meta: {
            total_items: count,
        }
    }
}

async function addStudentClass(payload: StudentClassAddSchema): Promise<any> {
    const student = await findStudent({
        id: payload.student_id
    })

    if (!student) {
        throw new HttpError('Data siswa tidak ditemukan', 400)
    }

    return createStudentClass({
        student_id: student.id,
        class_id: payload.class_id,
        status: payload.type,
        created_at: moment().toDate(),
        created_by: payload.created_by,
    })
}

async function groupBy(params: StudentGroupBySchema, school_id: string): Promise<any> {
    const { by } = params

    if (!by) {
        throw new HttpError("Field 'by' is required", 400)
    }

    const fields = by.split(",") as StudentScalarFieldEnum[]
    const provinceFilter = params?.province?.split(",")

    const condition: StudentWhereInput = {
        school_id: school_id,
    }

    if (provinceFilter && provinceFilter.length > 0) {
        condition.province = {
            in: provinceFilter,
        };
    }

    const result = await Promise.all(
        fields.map(async (field) => {
            const res = await groupByField([field], condition);

            const data = await Promise.all(
                res.map(async (item: any) => {
                    const id = item[field];
                    const name = id ? await getRegionName(field, id as string) : "Unknown";
                    return {
                        [field]: id,
                        name,
                        total: item._count?._all ?? 0,
                    };
                })
            );
            return { field, data };
        })
    );

    return result
}

async function updateStudentRegistrationInfo(payload: UpdateRegistrationSchema, student_id: string, user_data: any): Promise<any> {
    const {
        nik,
        no_kk,
        name,
        nisn,
        phone_number,
        photo,
        gender,
        date_of_birth,
        place_of_birth,
        birth_order,
        number_of_siblings,
        sibling_student,
        address,
        province,
        city,
        district,
        village,
        postal_code,
        email,
        religion,
        school_origin,
        school_origin_npsn,
        guardian_info,
        registration_path,
        test_location,
    } = payload

    const student = await findStudent({
        id: student_id
    })

    if (!student) {
        throw new HttpError('Invalid selected student', 400)
    }

    const findOrder = await _validateDuplicateStudent(nisn, student.school_id, student_id);

    if (findOrder) {
        throw new HttpError('NISN sudah terdaftar! Mohon periksa kembali', 400)
    }

    let siblingStudent: NullableJsonField = []
    if (sibling_student && sibling_student.length > 0) {
        siblingStudent = sibling_student
    }

    const updateStudentData = {
        nik,
        no_kk,
        name,
        nisn,
        phone_number,
        gender,
        date_of_birth,
        place_of_birth,
        birth_order,
        number_of_siblings,
        siblings_student: siblingStudent,
        address,
        province,
        city,
        district,
        village,
        postal_code,
        email,
        religion,
        school_origin,
        school_origin_npsn,
        updated_by: user_data.user_id,
    };

    const update = await updateStudent(updateStudentData, {
        id: student_id
    })

    if (!update) {
        throw new HttpError('Gagal mengubah data Siswa! Silahkan coba kembali beberapa saat lagi', 500);
    }

    if (registration_path || test_location) {
        const registrationUpdateData: any = {};
        if (registration_path) {
            registrationUpdateData.registration_path = registration_path;
        }
        if (test_location) {
            registrationUpdateData.test_location = test_location;
        }

        await updateStudentRegistrationModel(registrationUpdateData, {
            student_id: student_id
        })
    }

    if (guardian_info && guardian_info.length > 0) {
        guardian_info.forEach(async (guardian: UpdateGuardianRegister) => {
            const studentGuardian = await updateGuardian({
                name: guardian.name,
                nik: guardian.nik,
                gender: guardian.gender,
                education: guardian.education,
                job: guardian.job,
                income_per_month: guardian.income_per_month,
                phone_number: guardian.phone_number,
                phone_number_sec: guardian.phone_number_sec,
                address: guardian.address,
                province: guardian.province,
                city: guardian.city,
                district: guardian.district,
                village: guardian.village,
                date_of_birth: guardian.date_of_birth,
                place_of_birth: guardian.place_of_birth,
                postal_code: guardian.postal_code,
                email: guardian.email,
            }, {
                id: guardian.id
            })

            // NOT REALY NEEDED NOW
            // if (studentGuardian) {
            //     const insertedGuardian = await createStudentGuardian({
            //         student_id: student.id,
            //         parent_id: studentGuardian.id,
            //         relationship: guardian.relationship,
            //         relationship_title: guardian.relationship_title,
            //         is_guardian: guardian.is_guardian,
            //     })
            // }
        })
    }

    return student
}

async function _validateDuplicateStudent(nisn: OptionalString, school_id: OptionalString, student_id?: string): Promise<any> {
    return findStudent({
        nisn: {
            equals: nisn,
            mode: 'insensitive'
        },
        school_id,
        ...(student_id && {
            id: {
                not: student_id
            }
        }),
    })
}

async function _sanitizeExamCardTemplate(template: string, data: any): Promise<string> {
    const sanitizedTemplate = template
        // 1️⃣ normalisasi line break dulu
        .replace(/<p>\s*(<strong>)?\s*<br>\s*(<\/strong>)?\s*<\/p>/gi, "\r\n")
        .replace(/<br\s*\/?>/gi, "\r\n")

        // 2️⃣ bold → WA format
        .replace(/<\/?strong>/gi, "*")

        // 3️⃣ p tag jadi paragraf
        .replace(/<p>([\s\S]*?)<\/p>/gi, (_: string, content: string) => {
            const clean = content.replace(/&nbsp;/gi, " ").trim()
            return clean ? clean + "\r\n" : ""
        })

        // 4️⃣ hapus tag HTML lain
        .replace(/<\/?[^>]+>/g, "")

        // 5️⃣ BERSIHKAN &nbsp; TERAKHIR
        .replace(/&nbsp;/gi, " ")

        // 6️⃣ rapikan spasi & newline
        .replace(/[ \t]+/g, " ")
        .replace(/\n{3,}/g, "\n\n")
        .trim()

    return sanitizedTemplate
        .replace('[SANTRI_NAME]', data?.name || '-')
        .replace('[REGISTRATION_NUMBER]', data?.reg_number || '-')
        .replace('[NISN_NUMBER]', data?.nisn || '-')
        .replace('[URL_EXAM_CARD]', data?.url || '-')
}

async function regenerateStudentExamCard(school_id: string): Promise<any> {
    const qSort = generateOrderBy('created_at:asc')

    const school = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/school/internal/${school_id}`,
    })

    if (!school?.success) {
        throw new HttpError('Sekolah tidak ditemukan', 400)
    }

    const templateResp = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/template/internal/code/WA_REGENERATE_EXAM_CARD`,
        payload: {
            school_id: school_id,
            payload: 'true'
        },
    })

    let template = templateResp?.success && templateResp?.data?.template ? templateResp?.data?.template : null

    const students = await findAllStudentsWithCondition({
        school_id: school_id,
        status: StudentStatus.REGISTERED,
    }, qSort, {
        registrations: {
            select: {
                registration_number: true,
                status: true,
                is_document_validated: true,
                admission_exam_card: true,
            }
        },
    })

    const result = []
    const studentsToRegenerate = []
    for (const student of students) {
        const registrationInfo = student.registrations

        if (student?.photo === null || student?.photo === '') continue
        if (!registrationInfo) continue
        if (registrationInfo.status !== StudentRegisterStatus.STUDENT_VALIDATION) continue
        if (registrationInfo.is_document_validated !== DocumentValidateEnum.APPROVED) continue
        if (registrationInfo.admission_exam_card) continue

        studentsToRegenerate.push(student)

        result.push({
            student_id: student.id,
            name: student.name,
            nisn: student.nisn,
        })

    }

    for (const student of studentsToRegenerate) {
        (async () => {
            try {
                const registrationInfo = student.registrations
                const examCardUrl = await generateExamCard(student.id)

                const templateWa = template
                    ? await _sanitizeExamCardTemplate(template, {
                        name: student.name,
                        reg_number: registrationInfo.registration_number,
                        nisn: student.nisn,
                        url: examCardUrl
                    })
                    : null

                const validPhone = await validatePhoneNumber(student?.phone_number)

                await apiClient({
                    method: 'POST',
                    url: process.env.MASTER_SERVICE_HOST + '/wa',
                    payload: {
                        type: 'REGENERATE_EXAM_CARD',
                        receiver: validPhone,
                        message: templateWa
                    },
                })
            } catch (err) {
                console.error('[REGENERATE EXAM CARD ERROR]', err)
            }
        })();
    }

    return {
        data: result,
        total: result.length
    }
}

const studentService = {
    getList,
    create,
    update,
    deleteStudent,
    getStudentDetail,
    getRegistrationStatusDetail,
    findById,
    UpdateRegistrationStatus,
    GetRegistrationHistory,
    addStudentClass,
    groupBy,
    generateExamCard,
    updateStudentRegistrationInfo,
    regenerateStudentExamCard
}

export default studentService