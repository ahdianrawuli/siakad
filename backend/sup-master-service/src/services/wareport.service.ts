import { SendWaSchema } from '../validations/wareport.schema';
import { formatPhoneNumber } from '../utils/general.utils';
import { createWaReport } from '../models/wareport.model';
import apiClient from '../utils/api-client.utils';

async function create(payload: SendWaSchema): Promise<any> {
    const {
        type,
        receiver,
        message
    } = payload;

    if (process.env.HOST === 'localhost') {
        console.log('Skipping WA send in localhost environment');
        return null;
    }

    const payloadWa = {
        api_key: process.env.WA_API_KEY,
        receiver: formatPhoneNumber(receiver),
        data: { message }
    }
    
    console.log('---------------- ** START CREATE WA REPORT LOG ** ----------------')
    console.log('PAYLOAD WA : ', payloadWa)
    const sendWaResponse = await apiClient({
        method: 'POST',
        url: process.env.WA_API_URL || '',
        payload: payloadWa,
    });

    console.log('SEND WA REPORT : ', sendWaResponse)
    let waStatus = '';
    if (sendWaResponse?.status) {
        waStatus = 'success'; 
    } else {
        waStatus = 'failed';
    }

    const waReport = await createWaReport({
        type: type,
        phone_number: formatPhoneNumber(receiver),
        message: message,
        status: waStatus,
        response: JSON.stringify(sendWaResponse)
    })

    console.log('WA REPORT : ', waReport)
    console.log('---------------- ** END CREATE WA REPORT LOG ** ----------------')
    return waReport;
}

const waReportService = {
    sendWa: create,
}

export default waReportService