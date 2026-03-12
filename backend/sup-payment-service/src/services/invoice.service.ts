import { CreateSchema, GetListSchema, PaySchema, UpdateSchema } from "../validations/invoice.schema"

import {
    createInvoice,
    createPaymentHistory,
    createPaymentProof,
    findInvoice,
    findInvoicesWithCondition,
    findInvoicesByStudentIdsCondition,
    findPaymentType,
    updateInvoice
} from "../models/invoice.model"
import {
    generateOrderBy,
    generatePagination,
    generateTotalPage
} from "../utils/general.utils"
import {
    InvoiceUncheckedUpdateInput,
    InvoiceWhereInput
} from "../types/prisma.types"
import HttpError from "../utils/error-handler.utils"
import moment from "moment"
import {
    InvoiceStatus,
    PaymentTypeEnum
} from "../generated/client"
import apiClient from "../utils/api-client.utils"
import {
    parseStringListFilter,
    parseEnumFieldFilter,
    parseStringRelationFilter,
    detectFileType
} from "../utils/general.utils"
import virtualService from "./virtual-account.service"

type BillingType = "c" | "i" | "m" | "n" | "x" | "o";

async function getList(params: GetListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        status,
        student_id,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: InvoiceWhereInput = {
        ...(search && {
            description: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        ...(status && { status: status as InvoiceStatus }),
        ...(student_id && { student_id: student_id }),
        school_id,
    };

    let [count, invoices] = await findInvoicesWithCondition(where, qSort, pagination)

    const items = (invoices || []).map((invoice) => ({
        ...invoice,
        created_by: invoice.created_by,
        status: _mapInvoiceStatus(invoice.status),
    }));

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

async function getListBatch(params: any): Promise<any> {
    const {
        student_ids,
        invoice_status,
        payment_type
    } = params;

    if (!student_ids || student_ids.length === 0) {
        return null;
    }

    let queryInvoice: InvoiceWhereInput;
    const invoiceStatusFilter = parseEnumFieldFilter(invoice_status, InvoiceStatus, "status");

    const paymentTypeFilter = parseStringRelationFilter(payment_type, "payment_type", "type");

    if (invoiceStatusFilter) {
        queryInvoice = { ...invoiceStatusFilter };
    }
    if (paymentTypeFilter) {
        queryInvoice = { ...queryInvoice, ...paymentTypeFilter };
    }

    const include = {
        virtual_account: true,
        payment_proof: true,
    }

    const invoices = await findInvoicesByStudentIdsCondition(student_ids, queryInvoice, include);

    if (invoices) {
        return invoices;
    }

    return null;
}


function _mapInvoiceStatus(status: string) {
    const InvoiceStatusLabel: Record<string, string> = {
        WAITING_PAYMENT: "MENUNGGU PEMBAYARAN",
        WAITING_VALIDATION: "MENUNGGU VALIDASI",
        VALIDATION_FAILED: "VALIDASI GAGAL",
        PAID: "LUNAS",
        CANCELLED: "DIBATALKAN",
        EXPIRED: "KADALUARSA",
    };

    return InvoiceStatusLabel[status] || 'N/A'
}

async function findById(invoice_id: string): Promise<any> {
    return findInvoice({
        id: invoice_id
    })
}

async function create(payload: CreateSchema, user_id: string): Promise<any> {
    const {
        student_id,
        issue_date,
        due_date,
        total_amount,
        payment_type_id,
        description,
        payment_type = 'va',
        billing_type = 'c'
    } = payload

    console.log('CREATE INVOICE PAYLOAD : ', JSON.stringify(payload))
    const studentInfo = await findStudent(student_id)

    const invoice = await createInvoice({
        student_id,
        invoice_number: _generateInvoiceNumber(studentInfo.name),
        school_id: studentInfo.school_id,
        issue_date: moment(issue_date).toISOString() || moment().toISOString(),
        due_date: moment(due_date).toISOString(),
        total_amount,
        payment_type_id,
        description,
        created_by: user_id,
    })

    if (!invoice) {
        throw new HttpError('Failed to create invoice! Please try again later.', 400)
    }

    await createPaymentHistory({
        invoice_id: invoice.id,
        created_at: moment().toISOString(),
        title: 'Invoice dibuat',
        description: 'Invoice dibuat oleh sistem'
    })

    let va = null
    if (process.env.HOST !== 'localhost' && payment_type === 'va') {
        va = await virtualService.createPSBFeeBilling({
            billing_type: billing_type as BillingType,
            student_id: student_id,
            nisn: studentInfo.nisn,
            amount: String(total_amount),
            cust_name: studentInfo?.name,
            cust_email: studentInfo?.guardians?.[0]?.parent?.email,
            cust_phone: studentInfo?.guardians?.[0]?.parent?.phone_number,
            desc: description || "",
        })
        console.log('VA CREATED : ', va)
    }

    return {
        ...invoice,
        virtual_account: va || null
    }
}

function _generateInvoiceNumber(studentName: string, date: Date = new Date()): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const datePart = `${year}${month}${day}`;

    const initials = studentName
        .split(" ")
        .map(word => word.charAt(0).toUpperCase())
        .join("");

    const randomNumber = Math.floor(100000 + Math.random() * 900000);

    return `${datePart}-${initials}-${randomNumber}`;
}

async function findStudent(student_id: string): Promise<any> {
    const studentInfo = await apiClient({
        method: 'GET',
        url: process.env.STUDENT_SERVICE_HOST + `/student/internal/${student_id}`,
    })

    if (!studentInfo) {
        throw new HttpError(`Can't retrieve student information`, 400)
    }

    return studentInfo?.data
}

async function update(payload: UpdateSchema, invoice_id: string, user_data: any): Promise<any> {
    const {
        user_id,
        school_id: user_school_id,
    } = user_data

    const allowedFields = [
        "issue_date", "due_date", "total_amount", "payment_type_id", "description"
    ];

    let updateData: InvoiceUncheckedUpdateInput = {};

    // Mapping semua allowed fields jika ada di payload
    for (const field of allowedFields) {
        if (payload[field as keyof UpdateSchema] !== undefined) {
            updateData[field as keyof InvoiceUncheckedUpdateInput] = payload[field as keyof UpdateSchema] as any;
        }
    }

    return updateInvoice({
        ...updateData,
        updated_by: user_id,
    }, {
        id: invoice_id
    })
}

async function deleteInvoice(id: string, user_id: string): Promise<any> {
    const selectedInvoice = await findInvoice({
        id
    });

    if (!selectedInvoice) {
        throw new HttpError('Invoice not found', 400)
    }

    return updateInvoice({
        deleted_at: moment().format(),
        deleted_by: user_id,
    }, {
        id
    })
}

async function pay(payload: PaySchema): Promise<any> {
    const {
        invoice_id,
        payment_date,
        payment_method,
        payment_proof,
        payment_info,
    } = payload

    const invoice = await findById(invoice_id)
    if (!invoice) throw new HttpError('Invoice not found', 400)

    if (payment_date && payment_method && payment_proof && payment_info) {
        type PayloadUpload =
            | { type: string; image: string }
            | { type: string; file: string };

        const uploadType = 'PAYMENT/PROOF';
        let moduleUrlUpload = '/image/single';
        let payloadUpload: PayloadUpload = {
            type: uploadType,
            image: payment_proof
        }
        if (detectFileType(payment_proof) === 'PDF') {
            moduleUrlUpload = '/file/single';
            payloadUpload = {
                type: uploadType,
                file: payment_proof
            };
        }

        const proof = await apiClient({
            method: 'POST',
            url: process.env.MASTER_SERVICE_HOST + moduleUrlUpload,
            payload: payloadUpload
        })

        await createPaymentProof({
            payment_date,
            payment_method,
            payment_proof: (proof.success ? proof?.data?.url : ""),
            ...(payment_info && {
                payment_info
            }),
            invoice_id
        })
    }

    const newInvoice = await updateInvoice({
        status: InvoiceStatus.WAITING_VALIDATION
    }, {
        id: invoice_id
    })


    apiClient({
        method: 'PUT',
        url: process.env.STUDENT_SERVICE_HOST + `/student/internal/register/status/${invoice.student_id}`,
        payload: {
            register_status: 'WAITING_PAYMENT_VALIDATION',
        },
    })

    await createPaymentHistory({
        invoice_id: invoice.id,
        created_at: moment().toISOString(),
        title: 'Pembayaran dilakukan',
        description: 'Pembayaran telah dilakukan dan menunggu validasi oleh admin'
    })

    return newInvoice
}

async function validate(invoice_id: string, user_id: string): Promise<any> {
    const invoice = await findById(invoice_id)
    if (!invoice) throw new HttpError('Invoice not found', 400)

    console.log('----- ** START LOG VALIDATE INVOICE ** ----')
    console.log('INVOICE ID : ', invoice_id)
    const newInvoice = await updateInvoice({
        status: InvoiceStatus.PAID,
        updated_at: moment().toISOString(),
        updated_by: user_id,
    }, {
        id: invoice_id
    })
    console.log('NEW INVOICE : ', newInvoice)

    await Promise.all([
        createPaymentHistory({
            invoice_id: invoice.id,
            created_at: moment().toISOString(),
            title: 'Pembayaran diverifikasi',
            description: 'Pembayaran telah terverifikasi oleh admin'
        }),

        apiClient({
            method: 'PUT',
            url: process.env.STUDENT_SERVICE_HOST + `/student/internal/register/status/${invoice.student_id}`,
            payload: {
                register_status: 'STUDENT_VALIDATION',
            }
        })
    ])
    console.log('----- ** END LOG VALIDATE INVOICE ** ----')

    return newInvoice
}

async function findPaymentTypeByType(school_id: string, type: PaymentTypeEnum): Promise<any> {
    return findPaymentType(school_id, type)
}

async function findInvoiceByStudentId(student_id: string, type?: string): Promise<any> {
    const student = await findStudent(student_id)

    let queryInvoice: InvoiceWhereInput;
    if (student) {
        const paymentType = await findPaymentTypeByType(student?.school_id, type as PaymentTypeEnum)

        if (paymentType) {
            const invoicePaymentTypeFilter = parseStringListFilter(paymentType?.id, "payment_type_id")

            if (invoicePaymentTypeFilter) {
                queryInvoice = { ...invoicePaymentTypeFilter };
            }
        }
    }

    const where: InvoiceWhereInput = {
        student_id,
        ...(queryInvoice ?? {}),
    };

    return findInvoice(
        where,
        {
            payment_proof: true,
            virtual_account: true
        }
    )
}

const invoiceService = {
    getList,
    getListBatch,
    create,
    update,
    deleteInvoice,
    findById,
    pay,
    validate,
    findPaymentTypeByType,
    findInvoiceByStudentId
}

export default invoiceService