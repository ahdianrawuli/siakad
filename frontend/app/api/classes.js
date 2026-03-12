import request from './libs/request';

const url_host =
    process.env.NEXT_PUBLIC_SCHOOL_SERVICE_HOST || "http://localhost:4002";

const listsClass = (params = {}) =>
    request(url_host, "/class", { method: "GET", query: params });

const detailClass = (id) =>
    request(url_host, `/class/${id}`, { method: "GET" });

const addClass = (payload) =>
    request(url_host, "/class", { method: "POST", body: payload });

const updateClass = (id, payload) =>
    request(url_host, `/class/${id}`, { method: "PUT", body: payload });

const deleteClass = (id) =>
    request(url_host, `/class/${id}`, { method: "DELETE" });

const listsHomeroomTeacher = (params = {}) =>
    request(url_host, `/class/homeroom`, { method: "GET", query: params });

const addHomeroomTeacher = (payload) =>
    request(url_host, "/class/homeroom", { method: "POST", body: payload });

const Classes = {
    listsClass,
    detailClass,
    addClass,
    updateClass,
    deleteClass,
    listsHomeroomTeacher,
    addHomeroomTeacher,
};

export default Classes;