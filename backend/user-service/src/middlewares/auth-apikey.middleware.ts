// middlewares/authApiKey.ts
export function authenticateApiKey(req: any, res: any, next: any) {
    const apiKey = req.headers['x-api-key'];
    if (apiKey === process.env.INTERNAL_API_KEY) {
        return next();
    }
    return res.status(403).json({ message: 'Invalid API Key' });
}