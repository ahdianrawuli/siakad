import request from './libs/request';

const url_host = process.env.NEXT_PUBLIC_SCHOOL_SERVICE_HOST || 'http://localhost:4001';

const byFoundation = (foundationId) =>
    request(url_host, `/school/foundation/${foundationId}`, { method: 'GET', headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } });

const detail = (schoolId) =>
    request(url_host, `/school/${schoolId}`, { method: 'GET' });

const update = (schoolId, params) =>
    request(url_host, `/school/${schoolId}`, { method: 'PUT', body: params });

const summary = (schoolId) =>
    request(url_host, `/school/summary/${schoolId}`, { method: 'GET' })

const template = {
    lists: (params) =>
        request(url_host, '/template', { method: 'GET', query: params }),

    detail: (templateId) =>
        request(url_host, `/template/${templateId}`, { method: 'GET' }),

    update: (templateId, params) =>
        request(url_host, `/template/${templateId}`, { method: 'PUT', body: params })
}

const lists = {
    byFoundation,
};

const teacher = {
    lists: (params = {}) =>
        request(url_host, '/teacher', { method: 'GET', query: params }),
    create: (params) =>
        request(url_host, '/teacher', { method: 'POST', body: params }),
    update: (teacher_id, params) =>
        request(url_host, `/teacher/${teacher_id}`, { method: 'PUT', body: params }),
}

const staff = {
    lists: (params = {}) =>
        request(url_host, '/staff', { method: 'GET', query: params }),
    create: (params) =>
        request(url_host, '/staff', { method: 'POST', body: params }),
    update: (staff_id, params) =>
        request(url_host, `/staff/${staff_id}`, { method: 'PUT', body: params }),
    delete: (staff_id) =>
        request(url_host, `/staff/${staff_id}`, { method: 'DELETE' }),
    position: {
        lists: (params = {}) =>
            request(url_host, '/position', { method: 'GET' }),
        create: (params) =>
            request(url_host, '/position', { method: 'POST', body: params }),
        update: (position_id, params) =>
            request(url_host, `/position/${position_id}`, { method: 'PUT', body: params }),
    }
}

const ppdb = {
    lists: (params) =>
        request(url_host, `/ppdb`, { method: 'GET', query: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
    detail: {
        bySchoolId: (schoolId) =>
            request(url_host, `/ppdb/school/${schoolId}`, { method: 'GET', headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
    },
    create: (params) =>
        request(url_host, '/ppdb', { method: 'POST', body: params }),
    update: (ppdb_id, params) =>
        request(url_host, `/ppdb/${ppdb_id}`, { method: 'PUT', body: params }),
    set_active: (ppdb_id) =>
        request(url_host, `/ppdb/active/${ppdb_id}`, { method: 'PUT' })
}

const facility = {
    lists: (params = {}) =>
        request(url_host, '/facility', { method: 'GET', query: params }),
    create: (params) =>
        request(url_host, '/facility', { method: 'POST', body: params }),
    update: (facility_id, params) =>
        request(url_host, `/facility/${facility_id}`, { method: 'PUT', body: params }),
    delete: (facility_id) =>
        request(url_host, `/facility/${facility_id}`, { method: 'DELETE' }),
}

const dormitory = {
    lists: (params = {}) =>
        request(url_host, '/dormitory', { method: 'GET', query: params }),
    create: (params) =>
        request(url_host, '/dormitory', { method: 'POST', body: params }),
    update: (dormitory_id, params) =>
        request(url_host, `/dormitory/${dormitory_id}`, { method: 'PUT', body: params }),
    detail: (dormitory_id, params = {}) =>
        request(url_host, `/dormitory/${dormitory_id}`, { method: 'GET' }),
    student: {
        add: (params) =>
            request(url_host, '/dormitory/room/student', { method: 'POST', body: params }),
    },
    room: {
        add: (params) =>
            request(url_host, '/dormitory/room', { method: 'POST', body: params }),
        update: (room_id, params) =>
            request(url_host, `/dormitory/room/${room_id}`, { method: 'PUT', body: params }),
        detail: (room_id, params = {}) =>
            request(url_host, `/dormitory/room/${room_id}`, { method: 'GET' })
    },
    unit: {
        lists: (params = {}) =>
            request(url_host, '/dormitory/unit', { method: 'GET', query: params }),
        create: (params) =>
            request(url_host, '/dormitory/unit', { method: 'POST', body: params }),
        update: (unit_id, params) =>
            request(url_host, `/dormitory/unit/${unit_id}`, { method: 'PUT', body: params }),
        delete: (unit_id) =>
            request(url_host, `/dormitory/unit/${unit_id}`, { method: 'DELETE' }),
    }
}

const extracurricular = {
    lists: (params = {}) =>
        request(url_host, '/extracurricular', { method: 'GET', query: params }),
    create: (params) =>
        request(url_host, '/extracurricular', { method: 'POST', body: params }),
    update: (extracurricular_id, params) =>
        request(url_host, `/extracurricular/${extracurricular_id}`, { method: 'PUT', body: params }),
    delete: (extracurricular_id) =>
        request(url_host, `/extracurricular/${extracurricular_id}`, { method: 'DELETE' }),
    detail: (extracurricular_id) =>
        request(url_host, `/extracurricular/${extracurricular_id}`, { method: 'GET' }),
    student: {
        add: (params) =>
            request(url_host, '/extracurricular/student', { method: 'POST', body: params }),
    }
}

const Schools = {
    lists,
    teacher,
    staff,
    detail,
    update,
    ppdb,
    summary,
    template,
    facility,
    dormitory,
    registration: {
        path: {
            lists: () =>
                request(url_host, `/school-registration-path`, { method: 'GET' }),
            create: (params) =>
                request(url_host, `/school-registration-path`, { method: 'POST', body: params }),
            update: (path_id, params) =>
                request(url_host, `/school-registration-path/${path_id}`, { method: 'PUT', body: params }),
            detail: (id) =>
                request(url_host, `/school-registration-path/internal/detail/${id}`, { method: 'GET', headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
            listsInternal: (school_id) =>
                request(url_host, `/school-registration-path/internal/${school_id}`, { method: 'GET', headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } })
        }
    },
    extracurricular
}

export default Schools;