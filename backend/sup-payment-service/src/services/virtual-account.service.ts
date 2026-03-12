import moment from "moment"

import apiClient from "../utils/api-client.utils"
import BniEncryption from '../utils/BniEncryption'
import HttpError from "../utils/error-handler.utils"

import {
    InvoiceStatus,
    PaymentTypeEnum
} from "../generated/client"

import { generateInvoiceNumber, generateTrxId, getJakartaISODate } from "../utils/general.utils"

import { CreateBillingVASchema, UpdateBillingVASchema } from '../validations/virtual-account.schema'

import { findInvoice, createInvoice, updateInvoice, createPaymentHistory, paymentTypeDetail, findPaymentType } from '../models/invoice.model'
import VirtualAccountModel from '../models/virtual-account.model'

import { getSchoolDetail } from "./api-client/school.client"
import invoiceService from "./invoice.service"

// const cid = process.env.VA_CLIENT_ID || ""
// const sck = process.env.VA_SECRET_KEY || ""
async function _getSchoolSecret(school_id: string): Promise<any> {
    let sck = '';
    let cid = '';
    let prefix = '';

    const school = await getSchoolDetail(school_id)
    if (school) {
        const schoolCode = school?.data?.school_code

        switch (schoolCode) {
            case 'ALIYAH':
            case 'PDF':
                sck = process.env.VA_SECRET_KEY_ALIYAH || ""
                cid = process.env.VA_CLIENT_ID_ALIYAH || ""
                prefix = process.env.VA_PREFIX_ALIYAH || ""
                break;
            case 'TSANAWIYAH':
                sck = process.env.VA_SECRET_KEY_TSANAWIYAH || ""
                cid = process.env.VA_CLIENT_ID_TSANAWIYAH || ""
                prefix = process.env.VA_PREFIX_TSANAWIYAH || ""
                break;
            case 'MAHAD_ALY':
                sck = process.env.VA_SECRET_KEY_MAHAD_ALY || ""
                cid = process.env.VA_CLIENT_ID_MAHAD_ALY || ""
                prefix = process.env.VA_PREFIX_MAHAD_ALY || ""
                break;
            default:
                sck = ""
                cid = ""
                prefix = ""
                break;
        }
    }

    return {
        sck,
        cid,
        prefix
    }
}

async function decodeData(data: string, client_id: any): Promise<any> {
    let cid = '';
    let sck = '';
    let prefix = '';
    if (client_id === process.env.VA_CLIENT_ID_ALIYAH) {
        cid = process.env.VA_CLIENT_ID_ALIYAH || "";
        sck = process.env.VA_SECRET_KEY_ALIYAH || "";
        prefix = process.env.VA_PREFIX_ALIYAH || "";
    } else if (client_id === process.env.VA_CLIENT_ID_TSANAWIYAH) {
        cid = process.env.VA_CLIENT_ID_TSANAWIYAH || "";
        sck = process.env.VA_SECRET_KEY_TSANAWIYAH || "";
        prefix = process.env.VA_PREFIX_TSANAWIYAH || "";
    } else if (client_id === process.env.VA_CLIENT_ID_MAHAD_ALY) {
        cid = process.env.VA_CLIENT_ID_MAHAD_ALY || "";
        sck = process.env.VA_SECRET_KEY_MAHAD_ALY || "";
        prefix = process.env.VA_PREFIX_MAHAD_ALY || "";
    }

    const decoded = BniEncryption.decrypt(data, cid, sck)
    console.log('Decoded Data : ', decoded)
    return decoded
}

async function createPSBFeeBilling(params: CreateBillingVASchema): Promise<any> {
    const {
        billing_type = "c",
        trx_id,
        virtual_account,
        student_id,
        nisn,
        amount,
        cust_name = "",
        cust_email = "",
        cust_phone,
        desc = "",
        datetime_expired,
        prefix = "PSB",
        w_va = true
    } = params;

    console.log('--------------- ..:: START LOG CREATE PSB BILLING ::.. ---------------')
    console.log('Create Billing Params : ', JSON.stringify(params))
    const studentInfo = await _findStudent(student_id)
    if (!studentInfo) {
        throw new HttpError(`Student not found!`, 400)
    }

    const invoiceInfo = await findInvoice({ student_id })
    if (invoiceInfo?.status !== "WAITING_PAYMENT") {
        throw new HttpError(`Invoice Sudah dibayar atau tidak ditemukan!`, 400)
    }

    const school_id = studentInfo?.school_id
    const activePpdb = await await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/ppdb/school/${school_id}`,
    })

    let expired = new Date(Date.now() + 24 * 3600 * 1000);
    if (activePpdb?.success) {
        const ppdb = activePpdb?.data

        if (ppdb?.in_period && ppdb?.in_period?.admission_test && ppdb?.status.toUpperCase() === 'ACTIVE') {
            const admissionTest = new Date(ppdb?.in_period?.admission_test?.date);
            admissionTest.setDate(admissionTest.getDate() - 1)

            expired = admissionTest
            expired.setHours(0, 0, 0, 0);
        }
    }

    const secret = await _getSchoolSecret(school_id)
    console.log('SECRET : ', secret)
    console.log('CID : ', secret?.cid)
    console.log('SCK : ', secret?.sck)
    console.log('PREFIX : ', secret?.prefix)

    const expired_datetime = datetime_expired || getJakartaISODate(expired)

    const billing_id = trx_id || generateTrxId(prefix, nisn || "")
    const va_number = virtual_account ?? secret?.prefix + secret?.cid + String(nisn).replace(/\D/g, "").slice(-8)

    const dataVa = {
        client_id: secret?.cid,
        billing_type: billing_type,
        type: "createbilling",
        trx_id: billing_id,
        trx_amount: amount,
        datetime_expired: expired_datetime,
        ...(w_va && { virtual_account: va_number }),
        ...(cust_name && { customer_name: cust_name }),
        ...(cust_email && { customer_email: cust_email }),
        ...(cust_phone && { customer_phone: cust_phone }),
        ...(desc && { description: desc }),
    }

    console.log('Data VA : ', JSON.stringify(dataVa))
    const paramsVa = {
        client_id: secret?.cid,
        prefix: secret?.prefix,
        data: BniEncryption.encrypt(dataVa, secret?.cid, secret?.sck)
    }

    console.log('Params VA : ', JSON.stringify(paramsVa))

    const createBillingVa = await apiClient({
        method: 'POST',
        url: process.env.VA_HOST_URL || "",
        payload: paramsVa
    })

    console.log('Create Billing VA Response : ', JSON.stringify(createBillingVa))
    // const createBillingVa = {
    //     status: "000",
    // }

    if (createBillingVa.status === "000") {
        const decoded = BniEncryption.decrypt(createBillingVa?.data, secret?.cid, secret?.sck)
        console.log('Decoded Create Billing VA : ', JSON.stringify(decoded))
        console.log('--------------- ..:: END LOG CREATE PSB BILLING ::.. ---------------')

        return await VirtualAccountModel.createVirtualAccount({
            order_id: invoiceInfo.invoice_number,
            billing_type: billing_type,
            client_id: secret?.cid,
            customer_name: cust_name,
            customer_phone: cust_phone,
            customer_email: cust_email,
            description: desc,
            trx_amount: amount || "0",
            trx_id: billing_id,
            type: "createbilling",
            datetime_expired: expired_datetime,
            student_id: student_id,
            va_number: decoded?.virtual_account || va_number,
        })
    }

    console.log('--------------- ..:: END LOG CREATE PSB BILLING ::.. ---------------')
    return createBillingVa;
}

async function createVaBilling(params: CreateBillingVASchema): Promise<any> {
    const {
        billing_type = "c",
        trx_id,
        virtual_account,
        student_id,
        nisn,
        amount,
        cust_name = "",
        cust_email = "",
        cust_phone,
        desc = "",
        datetime_expired,
        prefix = "PSB",
        expiry_date = 14,
        w_va = true
    } = params;

    console.log('--------------- ..:: START LOG CREATE VA BILLING ::.. ---------------')
    console.log('Create VA Billing Params : ', JSON.stringify(params))
    const studentInfo = await _findStudent(student_id)
    if (!studentInfo) {
        throw new HttpError(`Student not found!`, 400)
    }

    const school_id = studentInfo?.school_id
    const secret = await _getSchoolSecret(school_id)

    const paymentType = await findPaymentType(school_id, prefix as PaymentTypeEnum)

    console.log('DATETIME EXPIRED : ', datetime_expired)
    let expired = new Date(Date.now() + Number(expiry_date) * 24 * 3600 * 1000);
    console.log('EXPIRED : ', expired)
    console.log('JAKARTA ISO DATE : ', getJakartaISODate());
    const billing_id = generateTrxId(prefix, trx_id || "")
    const expired_datetime = datetime_expired || getJakartaISODate(expired)
    const va_number = virtual_account ?? secret?.prefix + secret?.cid + trx_id

    console.log('EXPIRED DATETIME : ', expired_datetime)
    const dataInvoice = {
        student_id,
        invoice_number: generateInvoiceNumber(studentInfo.name),
        school_id: school_id,
        issue_date: getJakartaISODate(),
        due_date: expired_datetime,
        total_amount: Number(amount),
        payment_type_id: paymentType?.id || "",
        description: desc,
        created_by: 'System',
    };
    console.log('DATA INVOICE : ', dataInvoice)

    const invoice = await createInvoice(dataInvoice)

    if (!invoice) {
        throw new HttpError('Failed to create invoice! Please try again later.', 400)
    }

    await createPaymentHistory({
        invoice_id: invoice.id,
        created_at: getJakartaISODate(),
        title: 'Invoice BMS dibuat',
        description: 'Invoice BMS dibuat oleh sistem'
    })

    console.log('INVOICE : ', invoice)
    const dataVa = {
        client_id: secret?.cid,
        billing_type: billing_type,
        type: "createbilling",
        trx_id: billing_id,
        trx_amount: amount,
        datetime_expired: expired_datetime,
        ...(w_va && { virtual_account: va_number }),
        ...(cust_name && { customer_name: cust_name }),
        ...(cust_email && { customer_email: cust_email }),
        ...(cust_phone && { customer_phone: cust_phone }),
        ...(desc && { description: desc }),
    }

    console.log('Data VA : ', JSON.stringify(dataVa))
    const paramsVa = {
        client_id: secret?.cid,
        prefix: secret?.prefix,
        data: BniEncryption.encrypt(dataVa, secret?.cid, secret?.sck)
    }

    console.log('Params VA : ', JSON.stringify(paramsVa))
    const createBillingVa = await apiClient({
        method: 'POST',
        url: process.env.VA_HOST_URL || "",
        payload: paramsVa
    })

    console.log('CREATE VA BILLING : ', createBillingVa)
    if (createBillingVa.status === "000") {
        const decoded = BniEncryption.decrypt(createBillingVa?.data, secret?.cid, secret?.sck)
        console.log('Decoded Create Billing VA : ', JSON.stringify(decoded))
        console.log('--------------- ..:: END LOG CREATE VA BILLING ::.. ---------------')

        return await VirtualAccountModel.createVirtualAccount({
            order_id: invoice?.invoice_number,
            billing_type: billing_type,
            client_id: secret?.cid,
            customer_name: cust_name,
            customer_phone: cust_phone,
            customer_email: cust_email,
            description: desc,
            trx_amount: amount || "0",
            trx_id: billing_id,
            type: "createbilling",
            datetime_expired: expired_datetime,
            student_id: student_id,
            va_number: va_number,
        })
    } else if (createBillingVa?.status === "102") {
        const invoiceExists = await findInvoice({
            student_id,
            payment_type_id: paymentType?.id
        }, {
            virtual_account: true
        })

        console.log('INVOICE EXISTS : ', invoiceExists)
        console.log('UDAH DIGUNAIN')
        console.log('BILLING : ', billing_id)
        const reinquiryTrxId = invoiceExists?.virtual_account?.[0]?.trx_id || "";
        const dataVaReinquiry = {
            type: "inquirybilling",
            client_id: secret?.cid,
            trx_id: reinquiryTrxId
        }

        console.log('Data VA RE-Inquiry  : ', JSON.stringify(dataVaReinquiry))
        const paramsVaReinquiry = {
            client_id: secret?.cid,
            prefix: secret?.prefix,
            data: BniEncryption.encrypt(dataVaReinquiry, secret?.cid, secret?.sck)
        }
        console.log('Params VA RE-Inquiry  : ', JSON.stringify(paramsVaReinquiry))
        const reinquiry = await await apiClient({
            method: 'POST',
            url: process.env.VA_HOST_URL || "",
            payload: paramsVaReinquiry
        })
        console.log('RE-inquiry VA Response : ', JSON.stringify(reinquiry))

        if (reinquiry?.status === "000") {
            const reDecodedData = BniEncryption.decrypt(reinquiry?.data, secret?.cid, secret?.sck)
            console.log('RE INQUIRY DECODED DATA : ', reDecodedData)

            const isVAExists = await VirtualAccountModel.findVirtualAccount({
                trx_id: reDecodedData?.trx_id
            })

            console.log('RE INQUIRY VIRTUAL ACCOUNT : ', isVAExists)

            if (!isVAExists) {
                return await VirtualAccountModel.createVirtualAccount({
                    order_id: invoice?.invoice_number,
                    billing_type: isVAExists?.billing_type,
                    client_id: secret?.cid,
                    customer_name: isVAExists?.customer_name,
                    customer_phone: isVAExists?.customer_phone,
                    customer_email: isVAExists?.customer_email,
                    description: isVAExists?.description,
                    trx_amount: isVAExists?.trx_amount,
                    trx_id: isVAExists?.trx_id,
                    type: "createbilling",
                    datetime_expired: isVAExists?.datetime_expired_iso8601,
                    student_id: student_id,
                    va_number: isVAExists?.virtual_account,
                })
            }

            return isVAExists
        }
    }

    console.log('--------------- ..:: END LOG CREATE VA BILLING ::.. ---------------')
    return createBillingVa;
}

async function updateBilling(params: UpdateBillingVASchema): Promise<any> {
    console.log('--------------- ..:: START LOG UPDATE BILLING ::.. ---------------')
    const {
        billing_type = "c",
        trx_id,
        amount,
        datetime_expired,
    } = params;
    const virtualAccount = await VirtualAccountModel.findVirtualAccount({ trx_id: trx_id })

    if (!virtualAccount) {
        throw new HttpError('Virtual Account not found', 404)
    }

    const student = await _findStudent(virtualAccount?.student_id)
    if (!student) {
        throw new HttpError(`Student not found!`, 400)
    }

    const school_id = student?.school_id
    const secret = await _getSchoolSecret(school_id)
    const dataVa = {
        trx_amount: amount || virtualAccount.trx_amount,
        customer_name: virtualAccount.customer_name,
        customer_phone: virtualAccount.customer_phone,
        customer_email: virtualAccount.customer_email,
        datetime_expired: datetime_expired || virtualAccount?.datetime_expired,
        trx_id: trx_id,
        type: "updatebilling",
        billing_type: billing_type,
        virtual_account: virtualAccount.va_number,
        client_id: secret?.cid,
        description: virtualAccount.description,
    }

    console.log('Data VA Update : ', JSON.stringify(dataVa))
    const paramsVa = {
        client_id: secret?.cid,
        prefix: secret?.prefix,
        data: BniEncryption.encrypt(dataVa, secret?.cid, secret?.sck)
    }
    console.log('Params VA Update : ', JSON.stringify(paramsVa))

    const updateBillingVa = await await apiClient({
        method: 'POST',
        url: process.env.VA_HOST_URL || "",
        payload: paramsVa
    })
    console.log('Update Billing VA Response : ', JSON.stringify(updateBillingVa))

    if (updateBillingVa && updateBillingVa.status === "000") {
        const decoded = BniEncryption.decrypt(updateBillingVa?.data, secret?.cid, secret?.sck)
        console.log('Decoded Update Billing VA : ', JSON.stringify(decoded))
        console.log('--------------- ..:: END LOG UPDATE BILLING ::.. ---------------')

        return decoded
    }

    console.log('--------------- ..:: END LOG UPDATE BILLING ::.. ---------------')
    return updateBillingVa
}

async function _findStudent(student_id: string): Promise<any> {
    const studentInfo = await apiClient({
        method: 'GET',
        url: process.env.STUDENT_SERVICE_HOST + `/student/internal/${student_id}`,
    })

    if (!studentInfo) {
        throw new HttpError(`Can't retrieve student information`, 400)
    }

    return studentInfo?.data
}

async function inquiry(trx_id: string): Promise<any> {
    console.log('--------------- ..:: START LOG INQUIRY BILLING ::.. ---------------')
    const virtualAccount = await VirtualAccountModel.findVirtualAccount({ trx_id: trx_id })

    console.log('VIRTUAL ACCOUNT : ', virtualAccount)
    if (!virtualAccount) {
        throw new HttpError('Virtual Account not found', 404)
    }

    const student = await _findStudent(virtualAccount?.student_id)
    if (!student) {
        throw new HttpError(`Student not found!`, 400)
    }

    const school_id = student?.school_id
    const secret = await _getSchoolSecret(school_id)

    const dataVa = {
        type: "inquirybilling",
        client_id: secret?.cid,
        trx_id: trx_id
    }

    console.log('Data VA Inquiry : ', JSON.stringify(dataVa))
    const paramsVa = {
        client_id: secret?.cid,
        prefix: secret?.prefix,
        data: BniEncryption.encrypt(dataVa, secret?.cid, secret?.sck)
    }
    console.log('Params VA Inquiry : ', JSON.stringify(paramsVa))

    const inquiry = await await apiClient({
        method: 'POST',
        url: process.env.VA_HOST_URL || "",
        payload: paramsVa
    })
    console.log('Inquiry VA Response : ', JSON.stringify(inquiry))

    if (inquiry && inquiry.status === "000") {
        const decoded = BniEncryption.decrypt(inquiry?.data, secret?.cid, secret?.sck)
        console.log('Decoded Inquiry VA : ', JSON.stringify(decoded))
        console.log('--------------- ..:: END LOG INQUIRY BILLING ::.. ---------------')

        return decoded
    }
    console.log('--------------- ..:: END LOG INQUIRY BILLING ::.. ---------------')
    return inquiry
}

async function callback(params: any): Promise<any> {
    const {
        client_id,
        data
    } = params

    console.log('--------------- ..:: START LOG VA CALLBACK ::.. ---------------')
    console.log('[VA CALLBACK] CLIENT ID : ', client_id)
    console.log('[VA CALLBACK] Data : ', JSON.stringify(data))

    let cid = '';
    let sck = '';
    let prefix = '';
    if (client_id === process.env.VA_CLIENT_ID_ALIYAH) {
        cid = process.env.VA_CLIENT_ID_ALIYAH || "";
        sck = process.env.VA_SECRET_KEY_ALIYAH || "";
        prefix = process.env.VA_PREFIX_ALIYAH || "";
    } else if (client_id === process.env.VA_CLIENT_ID_TSANAWIYAH) {
        cid = process.env.VA_CLIENT_ID_TSANAWIYAH || "";
        sck = process.env.VA_SECRET_KEY_TSANAWIYAH || "";
        prefix = process.env.VA_PREFIX_TSANAWIYAH || "";
    } else if (client_id === process.env.VA_CLIENT_ID_MAHAD_ALY) {
        cid = process.env.VA_CLIENT_ID_MAHAD_ALY || "";
        sck = process.env.VA_SECRET_KEY_MAHAD_ALY || "";
        prefix = process.env.VA_PREFIX_MAHAD_ALY || "";
    }

    console.log('[VA CALLBACK] CID : ', cid)
    console.log('[VA CALLBACK] SCK : ', sck)
    console.log('[VA CALLBACK] PREFIX : ', prefix)
    if (client_id !== cid) {
        throw new HttpError('Wrong Client ID', 400, null)
    }

    const decodedData = BniEncryption.decrypt(data, cid, sck)
    // const decodedData = { "trx_id": "BMS-20200016-8881", "virtual_account": "9882235120200016", "customer_name": "ABDUL QADIR JAILANI", "trx_amount": "15750000", "payment_amount": "10000000", "cumulative_payment_amount": "15750000", "payment_ntb": "206311", "datetime_payment": "2026-01-28 01:58:48", "datetime_payment_iso8601": "2026-01-28T01:58:48+07:00" }
    console.log('[VA CALLBACK] Data Decoded : ', JSON.stringify(decodedData))

    if (decodedData) {
        const vAccount = await VirtualAccountModel.findVirtualAccount({
            trx_id: decodedData?.trx_id,
            va_number: decodedData?.virtual_account
        }, {
            invoice: true
        })

        console.log('[VA CALLBACK] VA Account : ', vAccount)
        if (vAccount) {
            const paymentType = await paymentTypeDetail(vAccount?.invoice?.payment_type_id)
            let updatedVA = null;
            console.log('[VA CALLBACK] PAYMENT TYPE : ', paymentType)
            if (paymentType?.type === 'PPDB' as PaymentTypeEnum) {
                await invoiceService.pay({ invoice_id: vAccount.invoice.id })

                updatedVA = await VirtualAccountModel.updateVirtualAccount({
                    datetime_payment: decodedData?.datetime_payment_iso8601,
                    status: 'paid',
                    payment_amount: String(decodedData?.payment_amount),
                    references_number: decodedData?.payment_ntb
                }, {
                    id: vAccount.id
                })

                console.log(`[VA CALLBACK] ${paymentType?.type} Updated VA : `, updatedVA)

                const validateInvoice = await invoiceService.validate(vAccount.invoice.id, 'System')
                console.log(`[VA CALLBACK] ${paymentType?.type} Validate Invoice : `, validateInvoice);

                const studentInfo = await _findStudent(validateInvoice?.student_id)
                console.log(`[VA CALLBACK] ${paymentType?.type} Student Info : `, studentInfo)

                const sendNotification = await apiClient({
                    method: 'POST',
                    url: process.env.MASTER_SERVICE_HOST + `/notification/send`,
                    payload: {
                        user_id_from: String(studentInfo?.guardians?.[0]?.parent?.id),
                        user_entity_from: 'ORANG_TUA',
                        school_id: validateInvoice?.school_id,
                        type: 'FIREBASE',
                        channel: 'PAYMENT',
                        method: 'REGISTRATION',
                        content: {
                            title: 'Pembayaran PBB',
                            subtitle: 'Pembayaran PBB Santri Baru',
                            student: {
                                id: studentInfo?.id,
                                name: studentInfo?.name,
                                nisn: studentInfo?.nisn
                            }
                        }
                    }
                })

                console.log('[VA CALLBACK] Send Notification : ', sendNotification)
            } else if (paymentType?.type === 'BMS' as PaymentTypeEnum) {
                console.log('BMS')
                const paymentAmount = Number(vAccount?.payment_amount) + Number(decodedData?.payment_amount);
                let vaStatus = paymentAmount >= Number(vAccount?.trx_amount) ? "paid" : "pair"

                console.log(`[VA CALLBACK] ${paymentType?.type} PAYMENT AMOUNT : `, paymentAmount)
                console.log(`[VA CALLBACK] ${paymentType?.type} VA STATUS : `, vaStatus)
                updatedVA = await VirtualAccountModel.updateVirtualAccount({
                    datetime_payment: decodedData?.datetime_payment_iso8601,
                    status: vaStatus,
                    payment_amount: String(paymentAmount),
                    references_number: decodedData?.payment_ntb
                }, {
                    id: vAccount.id
                })

                console.log(`[VA CALLBACK] ${paymentType?.type} Updated VA : `, updatedVA)

                const invoiceStatus = vaStatus === 'paid' ? InvoiceStatus.PAID : InvoiceStatus.PAIR_PAYMENT
                await updateInvoice({
                    status: invoiceStatus,
                    paid_at: decodedData?.datetime_payment_iso8601,
                    transaction_ref: decodedData?.payment_ntb
                }, {
                    id: vAccount?.invoice?.id
                })
            }

            if (updatedVA) {
                const paymentHistoryCreated = await createPaymentHistory({
                    invoice_id: vAccount.invoice.id,
                    created_at: moment().toISOString(),
                    title: `Invoice ${paymentType?.type} dibayarkan`,
                    description: `Invoice ${paymentType?.type} dibayar oleh Virtual Account`
                })

                console.log(`[VA CALLBACK] ${paymentType?.type} PAYMENT HISTORY CREATED : `, paymentHistoryCreated)
            }

            console.log('--------------- ..:: END LOG VA CALLBACK ::.. ---------------')
            return {
                status: "000",
                message: "Success Payment"
            }
        }
    }

    console.log('--------------- ..:: END LOG VA CALLBACK ::.. ---------------')
    return {
        status: "001",
        message: "Failed Payment"
    }
}

export default {
    decodeData,
    createPSBFeeBilling,
    createVaBilling,
    updateBilling,
    inquiry,
    callback
}