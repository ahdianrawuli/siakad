import apiClient from "./api-client.utils";
import { detectFileType } from "./general.utils";

export async function uploadPaymentProof(payment_proof: string): Promise<any> {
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

    return proof
}