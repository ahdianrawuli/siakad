import apiClient from "../../utils/api-client.utils";

export async function getSchoolDetail(school_id: string) {
    const schoolInfo = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/school/internal/${school_id}`,
    })

    return schoolInfo
}

export async function getSchoolPpdbActive(school_id: string) {
    const findPpdbInfo = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/ppdb/school/${school_id}`,
    })

    return findPpdbInfo?.data || null
}

export async function getSchoolPpdbById(ppdb_id: string, user_id: string) {
    const findPpdbInfo = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/ppdb/internal/${ppdb_id}`,
        headers: {
            'user-id': user_id
        }
    })

    return findPpdbInfo
}

export async function getClassDetailById(class_id: string, user_id?: string) {
    const findClassInfo = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/class/internal/${class_id}`,
    })

    return findClassInfo
}