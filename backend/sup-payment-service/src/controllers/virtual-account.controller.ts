import HttpError from '../utils/error-handler.utils'
import virtualService from '../services/virtual-account.service'
import { CreateBillingVASchema, UpdateBillingVASchema, InquiryBillingSchema } from '../validations/virtual-account.schema'

async function decodeData(req: any, res: any, next: any) {
    try {
        if (!req.body.data) {
            return next(new HttpError('Data is required', 400, null))
        }

        const data = await virtualService.decodeData(req.body.data, req.body.client_id)
        res.success(data)
    } catch (error) {
        next(error)
    }   
}

async function createPSBFeeBilling(req: any, res: any, next: any) {
    try {
        const validate = CreateBillingVASchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const va = await virtualService.createPSBFeeBilling(req.body)
        res.success(va);
    } catch (error) {
        next(error)
    }
};

async function createVaBilling(req: any, res: any, next: any) {
    try {
        const validate = CreateBillingVASchema.safeParse(req.body);

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const va = await virtualService.createVaBilling(req.body)
        res.success(va);
    } catch (error) {
        next(error)
    }
};

async function updateBilling(req: any, res: any, next: any) {
    try {
        const validate = UpdateBillingVASchema.safeParse(req.body);
 
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }    
 
        const va = await virtualService.updateBilling(req.body)
        res.success(va);
    } catch (error) {
        next(error)
    }
}

async function inquiry(req: any, res: any, next: any) {
    try {
        const validate = InquiryBillingSchema.safeParse(req.body)

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const inquiry = await virtualService.inquiry(req.body.trx_id)
        res.success(inquiry)
    } catch (error) {
        next(error)
    }
}

async function callback(req: any, res: any, next: any) {
    try {
        console.log('[VA CALLBACK BODY] : ', JSON.stringify(req.body))
        const response = await virtualService.callback(req.body)
        console.log('[VA CALLBACK RESPONSE] : ', JSON.stringify(response))
        if (response) delete response?.id
        res.json(response)
    } catch (error) {
        next(error)
    }
}

async function callback2(req: any, res: any, next: any) {
    try {
        console.log('VA CALLBACK 2 BODY : ', JSON.stringify(req.body))
        const response = await virtualService.callback(req.body)
        if (response) delete response?.id
        res.success(response)
    } catch (error) {
        next(error)
    }
}

export default {
    decodeData,
    createPSBFeeBilling,
    createVaBilling,
    updateBilling,
    inquiry,
    callback,
    callback2
}