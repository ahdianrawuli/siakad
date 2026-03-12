import HttpError from '../utils/error-handler.utils';
import apiClient from '../utils/api-client.utils';
import { Request } from 'express';

const authorize = (action: string, subject: string) => {
    return async (req: Request, res: any, next: any) => {
        try {
            const token = req.headers.authorization;
            const headers: Record<string, string> = {};
            if (token) {
                headers['Authorization'] = token;
            }
            const hasPermission = await apiClient({
                method: 'GET',
                url: process.env.USER_SERVICE_HOST + "/auth/check-access",
                params: {
                    subject,
                    action,
                },
                headers,
            });
            
            if(hasPermission.data && hasPermission.data.hasPermission) next();
            else throw new HttpError('Forbidden: You do not have permission to perform this action', 403);
        } catch (error) {
            console.error(error)
            throw new HttpError('Forbidden: You do not have permission to perform this action', 403);
        }
    };
};

export { authorize };