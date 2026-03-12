import apiClient from "../../utils/api-client.utils";

export async function uploadFile(base64: string, type: string) {
    const file = await apiClient({
        method: 'POST',
        url: process.env.MASTER_SERVICE_HOST + `/file/single`,
        payload: {
            type: type,
            file: base64
        }
    })

    return file?.data || null
}

export async function sendWa(type: string, target: string, message: string) {
    const response = await apiClient({
        method: 'POST',
        url: process.env.MASTER_SERVICE_HOST + '/wa',
        payload: {
            type,
            receiver: target,
            message
        },
    });

    return response?.data || null
}