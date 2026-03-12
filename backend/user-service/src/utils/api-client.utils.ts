import axios, { AxiosRequestHeaders, Method } from 'axios';

interface ApiClientOptions {
    method: Method;
    url: string;
    payload?: any;
    params?: Record<string, any>;
    headers?: Record<string, string>;
    timeout?: number; // Optional: useful in some cases
}

/**
 * Generic API client to call other services
 * @param {ApiClientOptions} options
 * @returns {Promise<null|any>} response data or null on failure
 */
async function apiClient({
    method,
    url,
    payload,
    params,
    headers,
    timeout = 10000,
}: ApiClientOptions): Promise<any | null> {
    try {
        const mergedHeaders = {
            'x-api-key': process.env.INTERNAL_API_KEY || '',
            ...headers,
        };

        const response = await axios({
            method,
            url,
            data: payload,
            params,
            headers: mergedHeaders,
            timeout,
        });

        return response.data;
    } catch (error: any) {
        console.error('[apiClient] Error URL: ', error?.config?.url);
        console.error(`[apiClient] ${error?.config?.url} Request failed:`, error?.response?.data || error.message);
        return null;
    }
}

export default apiClient;
