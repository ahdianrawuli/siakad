import { rateLimit } from 'express-rate-limit';

const rateLimiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    limit: 10000,
    standardHeaders: true,
    legacyHeaders: false,
})

export default rateLimiter