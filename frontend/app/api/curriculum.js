import request from './libs/request';

const url_host = process.env.NEXT_PUBLIC_CURRICULUM_SERVICE_HOST || 'http://localhost:4003';

const lists = () =>
    request(url_host, '/api/v1/curriculum-management/curriculum/list', { method: 'POST' })

const save = (payload) =>
    request(url_host, '/api/v1/curriculum-management/curriculum/save', { method: 'POST', body: payload })

const update = (payload) =>
    request(url_host, `/api/v1/curriculum-management/curriculum/update`, { method: 'PUT', body: payload })

const deleteCurriculum = (payload) =>
    request(url_host, `/api/v1/curriculum-management/curriculum/delete`, { method: 'DELETE', body: payload })

const subject = {
    lists: () =>
        request(url_host, '/api/v1/curriculum-management/subject/list', { method: 'POST' }),
    save: (payload) =>
        request(url_host, '/api/v1/curriculum-management/subject/save', { method: 'POST', body: payload }),
    update: (payload) =>
        request(url_host, `/api/v1/curriculum-management/subject/update`, { method: 'PUT', body: payload }),
    delete: (payload) =>
        request(url_host, `/api/v1/curriculum-management/subject/delete`, { method: 'DELETE', body: payload }),
}

const reportCard = {
    lists: (payload) =>
        request(url_host, '/api/v1/curriculum-management/report/list', { method: 'POST', body: payload }),
    save: (payload) =>
        request(url_host, '/api/v1/curriculum-management/report/save', { method: 'POST', body: payload }),
    update: (payload) =>
        request(url_host, `/api/v1/curriculum-management/report/update/`, { method: 'PUT', body: payload }),
}

const syllabus = {
    lists: (payload) =>
        request(url_host, '/api/v1/curriculum-management/syllabus/list', { method: 'POST', body: payload }),
    save: (payload) =>
        request(url_host, '/api/v1/curriculum-management/syllabus/save', { method: 'POST', body: payload }),
    update: (payload) =>
        request(url_host, `/api/v1/curriculum-management/syllabus/update`, { method: 'PUT', body: payload }),
    delete: (payload) =>
        request(url_host, `/api/v1/curriculum-management/syllabus/delete`, { method: 'DELETE', body: payload }),
}

const subjTeacher = {
    lists: () =>
        request(url_host, '/api/v1/curriculum-management/teacher/list', { method: 'POST', body: { teacherId: "" } }),
    save: (payload) =>
        request(url_host, '/api/v1/curriculum-management/teacher/save', { method: 'POST', body: payload }),
    update: (id, payload) =>
        request(url_host, `/api/v1/curriculum-management/teacher/update/`, { method: 'PUT', body: payload }),
}

const Curriculum = {
    lists,
    save,
    update,
    deleteCurriculum,
    subject,
    reportCard,
    syllabus,
    subjTeacher,
}

export default Curriculum;
