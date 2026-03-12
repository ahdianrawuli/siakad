import request from './libs/request';

const url_host = process.env.NEXT_PUBLIC_STUDENT_SERVICE_HOST || 'http://localhost:4002';

const register = (params = {}) =>
    request(url_host, '/student/register', { method: 'POST', body: params });

const lists = (params = {}) =>
    request(url_host, '/student', { method: 'GET', query: params });

const update = (student_id, params = {}) =>
    request(url_host, `/student/internal/update/${student_id}`, { method: 'PUT', body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } })

const groupby = (params = {}) =>
    request(url_host, '/student/groupby', { method: 'GET', query: params })

const detail = (studentId, params = {}) =>
    request(url_host, `/student/${studentId}`, { method: 'GET' });

const deleteSantri = (student_id) =>
    request(url_host, `/student/${student_id}`, { method: 'DELETE' })

const registration = {
    lists: (params = {}) =>
        request(url_host, '/registration', { method: 'GET', query: params }),
    summary: (schoolId) =>
        request(url_host, `/registration/summary/${schoolId}`, { method: 'GET' }),
    report: {
        registration_path: (filter = {}) =>
            request(url_host, `/report/registration-path`, { method: 'GET', query: filter }),
        region: (filter = {}) =>
            request(url_host, `/report/region-gender`, { method: 'GET', query: filter }),
    },
    checkStatus: (identifier) =>
        request(url_host, `/student/register/status/check/${identifier}`, { method: 'GET', headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
    detail: {
        parent: (params = {}) =>
            request(url_host, '/registration/parent', { method: 'POST', body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
    },
    update: {
        status: (student_id, params = {}) =>
            request(url_host, `/student/register/status/${student_id}`, { method: 'PUT', body: params }),
        data: (student_id, params = {}) =>
            request(url_host, `/registration/${student_id}`, { method: 'PUT', body: params }),
        student: (student_id, params = {}) =>
            request(url_host, `/student/registration/${student_id}`, { method: 'PUT', body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
    },
    delete: (student_id) =>
        request(url_host, `/registration/${student_id}`, { method: 'DELETE', headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
    history: () =>
        request(url_host, `/registration/history`, { method: 'GET' }),
    approval: (params) =>
        request(url_host, `/registration/approval`, { method: 'POST', body: params }),
    groupby: (params = {}) =>
        request(url_host, '/registration/groupby', { method: 'GET', query: params }),
    generate: {
        exam_card: (student_id = '') =>
            request(url_host, `/student/exam/${student_id}`, { method: 'GET', headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
        re_exam_card: (params = {}) =>
            request(url_host, `/student/internal/regenerate`, { method: 'POST', body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } })
    },
    total: {
        by_ppdb: (params = {}) =>
            request(url_host, '/registration/total/by-ppdb', { method: 'POST', body: params })
    }
}

const exports = {
    registration: {
        data: () =>
            request(url_host, `/registration/export`, { method: 'GET', isBlobResponse: true }),
    },
    by: {
        registration_path: (params = {}) =>
            request(url_host, `/export/registration_path`, { method: 'GET', query: params, isBlobResponse: true }),
    }
}

const parents = {
    lists: (params = {}) =>
        request(url_host, '/parent', { method: 'GET', query: params }),

    groupby: (params = {}) =>
        request(url_host, '/parent/groupby', { method: 'GET', query: params }),

}

const violation = {
    master: {
        lists: (params = {}) =>
            request(url_host, '/violation/master', { method: 'GET', query: params }),
        add: (params = {}) =>
            request(url_host, '/violation/master', { method: 'POST', body: params }),
        update: (violationMasterId, params = {}) =>
            request(url_host, `/violation/master/${violationMasterId}`, { method: 'PUT', body: params }),
        delete: (violationMasterId) =>
            request(url_host, `/violation/master/${violationMasterId}`, { method: 'DELETE' }),
    },
    student: {
        lists: (params = {}) =>
            request(url_host, '/violation/student/lists', { method: 'GET', query: params }),
        add: (params = {}) =>
            request(url_host, '/violation/student', { method: 'POST', body: params }),
        update: (violationStudentId, params = {}) =>
            request(url_host, `/violation/student/${violationStudentId}`, { method: 'PUT', body: params }),
        delete: (violationStudentId) =>
            request(url_host, `/violation/student/${violationStudentId}`, { method: 'DELETE' }),
    }
}

const documents = {
    create: (params = {}) =>
        request(url_host, '/document', { method: 'POST', body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } })
}

const classes = {
    create: (params = {}) =>
        request(url_host, '/internal/student/class', { method: 'POST', body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY }, }),

    lists: (params = {}) =>
        request(url_host, '/internal/student/class', { method: 'GET', query: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY }, }),
};

const achievements = {
    lists: (params = {}) =>
        request(url_host, '/achievement', { method: 'GET', query: params }),
    create: (params = {}) =>
        request(url_host, '/achievement', { method: 'POST', body: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
    detail: (achievementStudentId) =>
        request(url_host, `/achievement/${achievementStudentId}`, { method: 'GET' }),
    update: (achievementStudentId, params = {}) =>
        request(url_host, `/achievement/${achievementStudentId}`, { method: 'PUT', body: params }),
    delete: (achievementStudentId) =>
        request(url_host, `/achievement/${achievementStudentId}`, { method: 'DELETE' }),
}

const fImport = {
    exam: (params = {}) =>
        request(url_host, '/import/entrance-exam', { method: 'POST', body: params, isBlobResponse: true })
}

const conseling = {
    create: (params = {}) =>
        request(url_host, '/conseling', { method: 'POST', body: params }),
    lists: (params = {}) =>
        request(url_host, '/conseling', { method: 'GET', query: params }),
    detail: (conselingId) =>
        request(url_host, `/conseling/${conselingId}`, { method: 'GET' }),
    update: (conselingId, params = {}) =>
        request(url_host, `/conseling/${conselingId}`, { method: 'PUT', body: params }),
    delete: (conselingId) =>
        request(url_host, `/conseling/${conselingId}`, { method: 'DELETE' }),
    approval: (conselingId, params = {}) =>
        request(url_host, `/conseling/approval/${conselingId}`, { method: 'PUT', body: params }),
    result: (conselingId, params = {}) =>
        request(url_host, `/conseling/result/${conselingId}`, { method: 'PUT', body: params }),
}

const Students = {
    register,
    lists,
    update,
    groupby,
    detail,
    registration,
    exports,
    parents,
    violation,
    documents,
    classes,
    achievements,
    fImport,
    conseling,
}

export default Students;