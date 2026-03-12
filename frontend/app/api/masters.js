import request from './libs/request';

const url_host = process.env.NEXT_PUBLIC_MASTER_SERVICE_HOST || 'http://localhost:4003';

const province = {
    lists: (params = {}) => request(url_host, `/province`, { method: 'GET', query: params }),
    detail: (provinceId, params = {}) => request(url_host, `/province/${provinceId}`, { method: 'GET', body: params })
}

const city = {
    lists: (params = {}) => request(url_host, '/city', { method: 'GET', body: params }),
    detail: (cityId, params = {}) => request(url_host, `/city/${cityId}`, { method: 'GET', body: params }),
    byProvinceId: (provinceId, params = {}) => request(url_host, `/city/province/${provinceId}`, { method: 'GET', body: params })
}

const district = {
    lists: (params = {}) => request(url_host, '/district', { method: 'GET', body: params }),
    detail: (districtId, params = {}) => request(url_host, `/district/${districtId}`, { method: 'GET', body: params }),
    byCityId: (cityId, params = {}) => request(url_host, `/district/city/${cityId}`, { method: 'GET', body: params })
}

const village = {
    lists: (params = {}) => request(url_host, `/village`, { method: 'GET', body: params }),
    detail: (villageId, params = {}) => request(url_host, `/village/${villageId}`, { method: 'GET', body: params }),
    byDistrictId: (districtId, params = {}) => request(url_host, `/village/district/${districtId}`, { method: 'GET', body: params }),
}

const region = {
    province,
    city,
    district,
    village
}

const upload = {
    pdf: (params = {}) => request(url_host, `/file/single`, { method: 'POST', body: params }),
    image: (params = {}) => request(url_host, `/image/single`, { method: 'POST', body: params }),
    pdfForm: (params = {}) => request(url_host, `/file/single-form`, { method: 'POST', body: params }),
    imageForm: (params = {}) => request(url_host, `/image/single-form`, { method: 'POST', body: params }),
}

const notification = {
    lists: (params = {}) => request(url_host, '/notification/', { method: 'GET', query: params }),
}

const config = {
    academic_year: (params = {
        code: 'ACADEMIC_YEAR'
    }) => request(url_host, '/config', { method: 'GET', query: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
    lists: (params = {}) => request(url_host, '/config', { method: 'GET', query: params, headers: { 'x-api-key': process.env.NEXT_PUBLIC_INTERNAL_API_KEY } }),
}

const Masters = {
    region,
    upload,
    notification,
    config
}

export default Masters;