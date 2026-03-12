import request from './libs/request';

const url_host = process.env.NEXT_PUBLIC_USERS_SERVICE_HOST || 'http://localhost:4000';

const Users = {
    lists: (params) =>
        request(url_host, '/user', { method: 'GET', query: params }),
    update: (user_id, params) =>
        request(url_host, `/user/${user_id}`, { method: 'PUT', body: params }),
    updatePassword: (user_id, params) =>
        request(url_host, `/user/password/${user_id}`, { method: 'PUT', body: params }),
    auth: {
        login: (params = {}) =>
            request(url_host, '/auth/login', { method: 'POST', body: params, isTokenRequired: false }),
        logout: (params = {}) =>
            request(url_host, '/auth/signout', { method: 'POST', body: params, isTokenRequired: false }),
    },
    token: {
        refresh: (params = {}) =>
            request(url_host, '/auth/refresh-token', { method: 'POST', body: params, isTokenRequired: false }),
        upsertFcm: (params = {}) =>
            request(url_host, '/user/update-fcm-token', { method: 'POST', body: params })
    },
    menu: {
        lists: (params) =>
            request(url_host, '/menu', { method: 'GET', query: params }),
        listsAll: (params) =>
            request(url_host, '/menu/all', { method: 'GET', query: params }),
        tree: () =>
            request(url_host, '/user/me/menu', { method: 'GET' }),
    },
    role: {
        lists: (params) =>
            request(url_host, '/role', { method: 'GET', query: params }),
        detail: (id) =>
            request(url_host, `/role/${id}`, { method: 'GET' }),
        add: (params) =>
            request(url_host, '/role', { method: 'POST', body: params }),
        update: (role_id, params) =>
            request(url_host, `/role/${role_id}`, { method: 'PUT', body: params }),
        delete: (role_id) =>
            request(url_host, `/role/${role_id}`, { method: 'DELETE' }),
        permissions: {
            update: (role_id, params) =>
                request(url_host, `/role/permission/${role_id}`, { method: 'PUT', body: params })
        }
    },
    credentials: {
        get: (params = {}) =>
            request(url_host, '/user/password', { method: 'GET', query: params }),
        regenerate: (params = {}) =>
            request(url_host, '/user/password', { method: 'POST', body: params }),
        resendWa: (params = {}) =>
            request(url_host, '/user/send-credential-wa', { method: 'POST', body: params })
    }
}

export default Users;