import apiClient from "../../utils/api-client.utils"

export async function getStudentByStudentId(student_id: string): Promise<any> {
    const getStudentInfo = await apiClient({
        method: "GET",
        url: process.env.STUDENT_SERVICE_HOST + `/student/internal/${student_id}`,
    })

    return getStudentInfo?.data || null
}

export async function getStudentCountByClass(class_id: string): Promise<number> {
    const getStudentClassCount = await apiClient({
        method: "GET",
        url: process.env.STUDENT_SERVICE_HOST + `/internal/student/class/count/${class_id}`,
    })

    return getStudentClassCount?.data || 0
}

export async function getStudentCountBySchool(school_id: string): Promise<number> {
    const getStudentSchoolCount = await apiClient({
        method: "GET",
        url: process.env.STUDENT_SERVICE_HOST + `/internal/student/school/count/${school_id}`,
    })

    return getStudentSchoolCount?.data || 0
}