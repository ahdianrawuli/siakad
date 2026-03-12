// middlewares/authApiKey.ts
export function authenticateApiKey(req: any, res: any, next: any) {
    const apiKey = req.headers['x-api-key'];
    const userId = req.headers['x-user-id'];
    
    if (!apiKey) {
        return res.status(403).json({ message: 'API Key is required' });
    }

    if (apiKey === process.env.INTERNAL_API_KEY) {
        req.user_data = {
            user_id: userId
        }

        return next();
    }
    return res.status(403).json({ message: 'Invalid API Key' });
}