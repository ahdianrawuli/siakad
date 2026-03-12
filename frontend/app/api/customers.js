import request from './libs/request';

const url_host = process.env.NEXT_PUBLIC_SUPEER_HOST || 'http://localhost:7001/api/v01/';

const lists = (params = {}) =>
    request(url_host, '/users/get-all', { method: 'GET', query: params });

const save = (params = {}) =>
    request(url_host, '/users/save', { method: 'POST', query: params });

const update = (params = {}) =>
    request(url_host, '/users/update', { method: 'POST', query: params });

const Customers = {
    lists,
    save,
    update
}

export default Customers;