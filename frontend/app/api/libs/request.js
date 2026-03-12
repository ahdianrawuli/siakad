import axios from "axios";
import { userAuthStore } from "@/store/auth.store";

// const api = axios.create({
//     headers: {
//         "Content-Type": "application/json",
//     },
// });
const api = axios.create();

const isServer = typeof window === "undefined";

/**
 * Request Interceptor → inject accessToken terbaru
 */
api.interceptors.request.use(async (config) => {
    if (isServer) return config;

    const { accessToken, checkAndRefreshToken } = userAuthStore.getState();
    let token = accessToken;

    if (!token) {
        token = await checkAndRefreshToken();
    }

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

/**
 * Response Interceptor → kalau 401, refresh sekali lalu retry
 */
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (isServer) return Promise.reject(error);

        const originalRequest = error.config;
        const { checkAndRefreshToken } = userAuthStore.getState();

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            const newToken = await checkAndRefreshToken();
            if (newToken) {
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            }
        }

        return Promise.reject(error);
    }
);

async function request(url_host, endpoint, options = {}) {
    const {
        method = "GET",
        query = null,
        body = null,
        headers = {},
        isTokenRequired = true,
        isBlobResponse = false,
    } = options;

    const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

    let url = `${url_host}${endpoint}`;
    if (query !== null) {
        const queryString = new URLSearchParams(query).toString();
        url += `?${queryString}`;
    }

    try {
        const config = {
            url,
            method,
            responseType: isBlobResponse ? "blob" : "json",
            headers: {
                ...headers,
            },
        };

        if (body !== null) {
            if (body instanceof FormData) {
                config.data = body;
            } else {
                config.data = body;
                config.headers["Content-Type"] = "application/json";
            }
        }

        if (isTokenRequired === false) {
            config.transformRequest = [
                (data, headers) => {
                    delete headers.Authorization;
                    return JSON.stringify(data);
                },
            ];
        }

        const res = await api.request(config);

        return isBlobResponse ? res : res.data;
    } catch (error) {
        return (
            error.response?.data || {
                success: false,
                message: error.message || "Network Error",
            }
        );
    }
}

export default request;