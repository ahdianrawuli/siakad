import HttpError from '../utils/error-handler.utils'
import 
    authService
 from '../services/auth.service'
import {
    RegistrationSchema,
    LoginSchema,
    RefreshTokenSchema,
    CheckAccessSchema,
} from '../validations/auth.schema'

async function register(req: any, res: any, next: any) {
    try {
        const validate = RegistrationSchema.safeParse(req.body);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await authService.register(req.body, req.user_data);
        res.success(users);
    } catch (error) {
        next(error)
    }
    
};

async function login(req: any, res: any, next: any) {
    try {
        const validate = LoginSchema.safeParse(req.body);
        
        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const users = await authService.login(req.body);
        res.success(users);
    } catch (error) {
        console.error(error)
        next(error)
    }
};

async function verifyPhoneNumber(req: any, res: any, next: any) {
    try {
        const verify = await authService.verifyPhoneNumber(req.body);

        res.success(verify);
    } catch (error) {
        next(error)
    }
}

async function refreshToken(req: any, res: any, next: any) {
    const validate = RefreshTokenSchema.safeParse(req.body)

    if (!validate.success) {
        return next(new HttpError('Validation error', 400, validate.error.issues))
    }

    const accessToken = await authService.refreshToken(req.body)
    res.success(accessToken);
}

async function checkAccess(req: any, res: any, next: any) {
    try {
        const validate = CheckAccessSchema.safeParse(req.query)

        if (!validate.success) {
            return next(new HttpError('Validation error', 400, validate.error.issues))
        }

        const accessToken = await authService.checkAccess(req)
        res.success(accessToken);
    } catch (error) {
        next(error)
    }
}

async function signOut(req: any, res: any, next: any) {
    const validate = RefreshTokenSchema.safeParse(req.body)

    if (!validate.success) {
        return next(new HttpError('Validation error', 400, validate.error.issues))
    }

    const result = await authService.signOut(req.body)
    res.success(result);
}

export default {
    register,
    login,
    verifyPhoneNumber,
    refreshToken,
    checkAccess,
    signOut,
}