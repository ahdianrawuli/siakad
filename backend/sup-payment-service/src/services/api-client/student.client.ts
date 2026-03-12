import apiClient from "../../utils/api-client.utils";

export async function getStudentByGradeAndProgramStudy(school_id: string, grade: number, program_study?: string) {
    const result = await apiClient({
        method: 'GET',
        url: process.env.STUDENT_SERVICE_HOST + `/internal/student/grade/${grade}/program-study/${program_study || "all"}`,
    })

    return result?.data || null
}