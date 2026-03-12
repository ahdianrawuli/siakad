import apiClient from "../../utils/api-client.utils";

export async function getSchoolDetail(school_id: string) {
    const schoolInfo = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/school/internal/${school_id}`,
    })

    return schoolInfo
}
