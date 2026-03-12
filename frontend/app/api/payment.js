import { create } from 'domain';
import request from './libs/request';

const url_host = process.env.NEXT_PUBLIC_PAYMENT_SERVICE_HOST || 'http://localhost:4005';

const payInvoice = (params = {}) =>
    request(url_host, '/invoice/pay', { method: 'POST', body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } });

const validate = (invoice_id) =>
    request(url_host, `/invoice/validate/${invoice_id}`, { method: 'POST' })

const sppFeeLists = (params = {}) =>
    request(url_host, "/spp/fee", { method: "GET", query: params });

const createSppFee = (params = {}) =>
    request(url_host, "/spp/fee", { method: "POST", body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } });

const validateSppPayment = (params = {}) =>
    request(url_host, "/spp/fee/validate", { method: "POST", body: params });

const billSppByStudentLists = (params = {}) =>
    request(url_host, `/spp/bill/student`, { method: "GET", query: params });

const billPaySpp = (params = {}) =>
    request(url_host, `/spp/bill/pay`, { method: "POST", body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } });

const validateSppBillPayment = (params = {}) =>
    request(url_host, `/spp/bill/validate`, { method: "POST", body: params });

const spp = {
    fee: {
        lists: sppFeeLists,
        create: createSppFee,
        validate: validateSppPayment,
    },
    bill: {
        byStudentLists: billSppByStudentLists,
        pay: billPaySpp,
        validate: validateSppBillPayment,
    }
}
const Payments = {
    invoice: {
        pay: payInvoice,
        validate
    },
    virtual_account: {
        inquiry: (params = {}) =>
            request(url_host, `/virtual/account/inquiry`, { method: "POST", body: params }),
    },
    spp
}

export default Payments;