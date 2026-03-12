import { LoginSchema, RefreshTokenSchema, RegistrationSchema } from "../validations/auth.schema";
import {
    findExistIdentifier,
    createUser,
    updateUser,
    findUserByIdentifier,
    getUserPermission,
    findUser,
} from '../models/user.model';
import HttpError from '../utils/error-handler.utils';
import bcrypt from 'bcrypt';
import { validatePhoneNumber } from '../utils/general.utils';
import { generateOtp, sendAndGenerateOtp, verifyOtp } from '../utils/otp.utils';
import apiClient from '../utils/api-client.utils';
import jwt from 'jsonwebtoken';
import redis from '../config/redis.config';
import { createAbility } from '../utils/casl/abilities.utils';
import { UserCreateInput, UserUncheckedCreateInput } from "../types/prisma.types";

async function register(payload: RegistrationSchema, user_data: any): Promise<any> {
    const {
        email,
        phone_number,
        password
    } = payload

    const validPhone = await validatePhoneNumber(phone_number)
    const findExist = await findExistIdentifier(
        email,
        validPhone,
    )

    if (findExist) throw new HttpError('Email or phone number already exist', 400);
    else {
        const hash = bcrypt.hashSync(password, Number(process.env.SALT));

        const username = email.split('@')[0];
        const userData: UserUncheckedCreateInput = {
            username,
            email: payload.email,
            phone_number: validPhone,
            name: payload.name,
            password: hash,
            email_verified: false,
            role_id: payload.role_id,
            school_id: payload.school_id,
            entity: payload.entity,
            entity_id: payload.entity_id,
            created_by: user_data.user_id,
        }
        await createUser(userData);

        sendAndGenerateOtp(validPhone)
    }

    return 'ok'
}

async function verifyPhoneNumber(payload: any) {
    const {
        otp,
        phone_number,
    } = payload

    const isOtpValid = await verifyOtp(phone_number, otp);

    if (!isOtpValid) {
        throw new HttpError('Invalid OTP', 400)
    }

    const user = await findUserByIdentifier(phone_number);

    if (!user) throw new HttpError('User not found', 400)

    await updateUser({
        phone_verified: true,
        status: 1, //set to active
    }, { id: user.id })

    return 'Verification success'
}

async function login(payload: LoginSchema) {
    const {
        identifier,
        password,
        source,
        school_id,
    } = payload

    const user = await findUserByIdentifier(identifier, school_id, source)

    if (!user) throw new HttpError('User not found!', 400)

    const verify = bcrypt.compareSync(password, user.password)

    if (!verify) throw new HttpError('Password not match!', 400)

    const accessToken = await _generateAccessTokenByUserId(user.id)
    const refreshToken = await _generateAccessTokenByUserId(user.id, 'refresh_token')

    return {
        access_token: accessToken,
        refresh_token: refreshToken
    }
}

async function refreshToken(payload: RefreshTokenSchema) {
    const { refresh_token } = payload;

    const revokedRefreshToken = await redis.get(refresh_token);
    if (!refresh_token || revokedRefreshToken) {
        throw new HttpError('Invalid refresh token, please re-Login', 403)
    }

    try {
        const refreshTokenPayload: any = jwt.verify(refresh_token, process.env.JWT_SECRET as string);
        console.log(refreshTokenPayload, "RTP")
        const newAccessToken = await _generateAccessTokenByUserId(refreshTokenPayload.data.user_id);

        return { access_token: newAccessToken };
    } catch (err) {
        throw new HttpError('Failed assign new token');
    }
}

async function signOut(payload: any) {
    const {
        refresh_token,
    } = payload

    await redis.set(refresh_token, 'revoked', 'EX', Number(process.env.REFRESH_TOKEN_EXPIRY))

    return 'ok'
}

async function checkAccess(req: any) {
    const {
        subject,
        action,
    } = req.query

    if (!action || !subject) {
        throw new HttpError('Bad Request: action and subject are required', 400)
    }

    // Extract token from request header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new HttpError('Unauthorized: No token provided', 401)
    }

    const token = authHeader.split(' ')[1];

    // Verify and decode the token
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);

    // Get user with permissions from database
    const permissions = await _getUserPermissionsFromToken(decoded.data.user_id);
    if (!permissions) {
        throw new HttpError('User not found', 400)
    }

    const ability = await createAbility(permissions, null);

    // Check if the user can perform the action on the subject
    let hasPermission = ability.can(action.toLowerCase(), subject.toLowerCase());
    if (process.env.SKIP_AUTHORIZATION === "TRUE") {
        hasPermission = true
    }

    return {
        hasPermission,
        action,
        subject,
    };
}

// app.get('/profile', (req, res) => {
//     const authHeader = req.headers.authorization;
//     if (!authHeader) return res.status(401).json({ message: 'Missing token' });

//     const token = authHeader.split(' ')[1];

//     try {
//       const payload = jwt.verifyAccessToken(token);
//       res.json({ message: 'Protected data', user: payload });
//     } catch (err) {
//       res.status(401).json({ message: 'Invalid or expired token' });
//     }
// });

function _signToken(payload: any, expired: number) {
    const token = jwt.sign({
        exp: expired,
        data: payload,
    }, process.env.JWT_SECRET as any);

    return token
}

async function _generateAccessTokenByUserId(user_id: string, type = 'access_token') {
    const user = await findUser({
        id: user_id,
    }, {
        id: true,
        username: true,
        email: true,
        phone_number: true,
        name: true,
        profile_picture: true,
        school_id: true,
        entity: true,
        entity_id: true,
        role_id: true,
    })

    console.log(JSON.stringify(user), "USER")

    let jwtPayload, expired;
    if (type === 'access_token') {
        expired = Math.floor(Date.now() / 1000) + Number(process.env.ACCESS_TOKEN_EXPIRY)
        const permission = user?.role_id
            ? await getUserPermission(user.role_id)
            : null;

        jwtPayload = {
            user_id: user.id,
            username: user.username,
            email: user.email,
            phone: user.phone_number,
            name: user.name,
            profile_picture: user.profile_picture,
            school_id: user.school_id,
            entity: user.entity,
            entity_id: user.entity_id,
            role_id: user.role_id,
        }
    } else {
        expired = Math.floor(Date.now() / 1000) + Number(process.env.REFRESH_TOKEN_EXPIRY)
        jwtPayload = {
            user_id: user_id
        }
    }

    return _signToken(jwtPayload, expired)
}

async function _getUserPermissionsFromToken(user_id: string) {
    const user = await findUser(
        {
            id: user_id
        },
        {
            id: true,
            role_id: true
        }
    );

    if (!user.role_id) throw new HttpError('Unauthorized: Permission not configure properly', 403)

    return getUserPermission(user.role_id)
};

const authService = {
    register,
    login,
    verifyPhoneNumber,
    refreshToken,
    signOut,
    checkAccess,
}

export default authService