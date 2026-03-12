import {
    generateOrderBy,
    generatePagination,
    generateRandomPasswordNumber,
    generateTotalPage,
    validatePhoneNumber,
    validatePhoneNumberSanitazed,
    formatDateTime,
    sanitizeExamCardTemplate
} from "../utils/general.utils"
import { userStatuses } from "../utils/mapping.utils"
import HttpError from "../utils/error-handler.utils"
import moment from "moment"
import { NullableString, NullishString, OptionalString } from "../types/app.types"
import { CreateSchema, GetListSchema, UpdateInputSchema, UpdateSchema, UpdateSchemaType, GetUserPasswordSchema, UpdateUserPasswordSchema } from "../validations/user.schema"
import { UserUncheckedCreateInput, UserUncheckedUpdateInput, UserWhereInput } from "../types/prisma.types"
import { createUser, findExistIdentifier, findUser, findUsersWithCondition, findAllUsersWithCondition, updateUser, findUserDetail, deletingUser } from "../models/user.model"
import SchoolFcmTokenModel from "../models/school-fcm-token.model"
import bcrypt from 'bcrypt';
import roleService from '../services/role.service';
import menuService from "./menu.service"
import { findMenu, findMenus, findMenusWithPermission } from "../models/menu.model"
import apiClient from "../utils/api-client.utils"
import { UserEntity } from "../generated/client"
import oldDataDeletedModel from "../models/old-data-deleted.model"

async function getList(params: GetListSchema, school_id: NullableString): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        status,
        entity,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: UserWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        ...(status && { status: Number(status) }),
        ...(entity && {
            entity: {
                in: entity.split(",") as UserEntity[]
            }
        }),
        school_id,
    };

    let [count, users] = await findUsersWithCondition(where, qSort, pagination)

    const items = (users || []).map((user) => ({
        ...user,
        created_by: user.created_by,
        status: userStatuses(Number(user.status)),
    }));

    return {
        item: items,
        meta: {
            page: Number(page),
            limit: Number(limit),
            total_page: generateTotalPage(count, Number(limit) || 10),
            total_items: count,
        }
    }
}

async function getListInternal(params: GetListSchema, school_id: NullableString): Promise<any> {
    const {
        search,
        status,
        entity,
    } = params

    const where: UserWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        ...(status && { status: Number(status) }),
        ...(entity && {
            entity: {
                in: entity.split(",") as UserEntity[]
            }
        }),
        school_id,
    };

    let users = await findAllUsersWithCondition(where)

    return users;
}

async function create(payload: CreateSchema, user_data?: any, user_payload?: any, additional_payload?: any): Promise<any> {
    const {
        email,
        phone_number,
        entity,
        entity_id,
        name,
        school_id,
        role_id,
    } = payload

    const validPhone = await validatePhoneNumber(phone_number)
    const findExist = await findExistIdentifier(
        email,
        validPhone,
        school_id,
        entity
    )

    if (findExist) {
        if (additional_payload) {
            if (findExist?.passotp === "000000") {
                const newPassotp = generateRandomPasswordNumber(Number(process?.env?.PASSWORD_RANDOM_LENGTH) ?? 0);

                const updatedUser = await updateUser({
                    passotp: newPassotp
                }, {
                    id: findExist.id
                })

                _generateSendWa(findExist?.username, newPassotp, validPhone, user_payload, additional_payload)

                return updatedUser;
            } else {
                _generateSendWa(findExist?.username, findExist?.passotp, validPhone, user_payload, additional_payload)

                return findExist
            }
        } else {
            throw new HttpError('Email or phone number already exist', 400);
        }
    }

    let selectedRole = null
    if (role_id) {
        selectedRole = await roleService.findById(role_id)
        if (!selectedRole || selectedRole.school_id !== school_id) throw new HttpError('Selected role is invalid', 400)
    }

    const password = generateRandomPasswordNumber(Number(process?.env?.PASSWORD_RANDOM_LENGTH) ?? 0);
    const hash = bcrypt.hashSync(password, Number(process.env.SALT));

    const username = email.split('@')[0];
    const userData: UserUncheckedCreateInput = {
        username,
        email,
        phone_number: validPhone,
        name,
        password: hash,
        email_verified: false,
        role_id,
        school_id,
        entity,
        entity_id,
        status: 1,
        created_by: user_data?.user_id || 'System',
    }

    if (additional_payload) {
        userData.passotp = password;
    }

    const user = await createUser(userData);
    if (user && additional_payload) {
        // TODO: send generated password here
        _generateSendWa(username, password, validPhone, user_payload, additional_payload)
    }

    return user
}

async function detail(payload: any, user_data: any): Promise<any> {
    const where: UserWhereInput = {
        school_id: user_data?.school_id
    }

    const addWhere: UserWhereInput[] = [];

    if (payload?.id) addWhere.push({ id: payload?.id })
    if (payload?.username) addWhere.push({ entity_id: payload?.username })
    if (payload?.email) addWhere.push({ entity_id: payload?.email })
    if (payload?.entity) addWhere.push({ entity_id: payload?.entity })
    if (payload?.entity_id) addWhere.push({ entity_id: payload?.entity_id })

    if (addWhere.length > 0) {
        where.AND = addWhere;
    }

    const user = await findUserDetail(where, {
        role: {
            select: {
                name: true
            }
        }
    })

    if (!user) throw new HttpError('User not found', 400)

    return {
        id: user?.id,
        name: user?.name,
        role: user?.role,
        email: user?.email,
        phone_number: user?.phone_number,
        entity: user?.entity
    }
}

async function _generateSendWa(username: string, password: string, validPhone: string, user_payload: any, additional_payload: any): Promise<any> {
    const templateResp = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/template/internal/code/${additional_payload?.template_code}`,
        payload: {
            school_id: user_payload?.school_id,
            payload: 'true'
        },
    })

    if (templateResp?.success) {
        let template = templateResp?.data?.template

        template = template
            .replace(/<p>\s*(<strong>)?\s*<br>\s*(<\/strong>)?\s*<\/p>/gi, "\r\n")
            .replace(/<br\s*\/?>/gi, "\r\n")
            .replace(/<\/?strong>/gi, "*")
            .replace(/<p>([\s\S]*?)<\/p>/gi, (_match: string, content: string) => {
                const clean = content.trim()
                return clean ? clean + "\r\n" : ""
            })
            .replace(/<\/?[^>]+>/g, "")
            .trim()

        if (additional_payload?.template_code === 'WA_REGISTRATIONS') {
            await apiClient({
                method: 'POST',
                url: process.env.MASTER_SERVICE_HOST + '/wa',
                payload: {
                    type: 'REGISTER_STUDENT',
                    receiver: validPhone,
                    message: template
                        .replace('[SANTRI_NAME]', additional_payload?.data?.name || '-')
                        .replace('[PARENT_NAME]', additional_payload?.parent?.name || '-')
                        .replace('[REGISTRATION_NUMBER]', additional_payload?.registration?.number)
                        .replace('[NISN_NUMBER]', additional_payload?.data?.nisn || '-')
                        .replace('[USERNAME]', username)
                        .replace('[PASSWORD]', password)
                        .replace('[SUBMIT_TIME]', additional_payload?.registration?.created_at ? formatDateTime(additional_payload?.registration?.created_at) : '-')
                        .replace('[VA_NUMBER]', additional_payload?.virtual_account?.va_number || '-')
                        .replace('[EXPIRED_TIME]', additional_payload?.virtual_account?.datetime_expired ? formatDateTime(additional_payload?.virtual_account?.datetime_expired) : '-')
                        .replace('[PAYMENT_AMOUNT]', additional_payload?.virtual_account?.trx_amount ? `Rp ${Number(additional_payload?.virtual_account?.trx_amount).toLocaleString('id-ID')}` : '-')
                        .replace('[BASE_PUBLIC_URL]', process.env.BASE_PUBLIC_URL)
                },
            })
        } else if (additional_payload?.template_code === 'WA_STAFF_CREATE') {
            await apiClient({
                method: 'POST',
                url: process.env.MASTER_SERVICE_HOST + '/wa',
                payload: {
                    type: 'CREATE_USER_STAFF',
                    receiver: validPhone,
                    message: template
                        .replace('[STAFF_NAME]', user_payload?.name || '-')
                        .replace('[STAFF_USERNAME]', username)
                        .replace('[STAFF_PASSWORD]', password)
                        .replace('[CMS_URL]', process.env.CMS_URL)
                },
            })
        } else if (additional_payload?.template_code === 'WA_TEACHER_CREATE') {
            await apiClient({
                method: 'POST',
                url: process.env.MASTER_SERVICE_HOST + '/wa',
                payload: {
                    type: 'CREATE_USER_TEACHER',
                    receiver: validPhone,
                    message: template
                        .replace('[TEACHER_NAME]', user_payload?.name || '-')
                        .replace('[TEACHER_USERNAME]', username)
                        .replace('[TEACHER_PASSWORD]', password)
                        .replace('[CMS_URL]', process.env.CMS_URL)
                },
            })
        }

        return true
    }

    return false
}

async function updateInternal(payload: any, id: string, user_data: any): Promise<any> {
    const user = await detail({
        entity_id: id
    }, user_data)

    return await update(payload, user?.id, user_data)
}

async function update(payload: UpdateSchemaType, id: string, user_data: any): Promise<any> {
    let updateData: UserUncheckedUpdateInput = payload;
    if (payload?.email || payload?.phone_number) {
        let validPhone: OptionalString;
        if (payload?.phone_number) {
            validPhone = await validatePhoneNumber(payload.phone_number)
        }
        await _validateDuplicateMenu(payload?.email, validPhone)
    }

    return updateUser({
        ...updateData,
        updated_by: user_data.user_id,
    }, {
        id
    })
}

async function deleteUser(id: string, user_id: string): Promise<any> {
    const selectedUser = await findUser({
        id
    });

    if (!selectedUser) {
        throw new HttpError('User not found', 400)
    }

    return updateUser({
        deleted_at: moment().format(),
        deleted_by: user_id,
    }, {
        id
    })
}

async function deleteUserInternal(payload: any, id: string, user_id: string): Promise<any> {
    const selectedUser = await findUser({
        entity_id: id
    });

    if (!selectedUser) {
        throw new HttpError('User not found', 400)
    }

    await oldDataDeletedModel.create({
        channel: 'USER',
        data: selectedUser,
        deleted_by: user_id
    })

    return deletingUser({
        id: selectedUser?.id
    })
}

async function getUserPermissionMenu(user_id: string): Promise<any> {
    const user = await findUser({
        id: user_id
    }, {
        id: true,
        role_id: true,
    })

    if (!user) {
        throw new HttpError('User Not Found!', 400)
    }

    const parentMenus = await findMenus({
        parent_id: null,
        status: 1
    })

    if (parentMenus && parentMenus.length > 0) {
        const result = await Promise.all(
            parentMenus.map(async (parentMenu: any) => {
                const child = await findMenusWithPermission({
                    parent_id: parentMenu.id,
                    status: 1,
                    permission: {
                        some: {
                            role_id: user.role_id
                        }
                    }
                }, user.role_id)

                return {
                    parent_name: parentMenu.name,
                    child
                }
            })
        )

        return result
    }

    return null
}

async function updateUserPassword(payload: UpdateUserPasswordSchema, id: string, user_data: any): Promise<any> {
    const {
        old_password,
        new_password,
        new_password_confirm,
    } = payload
    const user = await findUserDetail({
        id
    })

    if (!user) throw new HttpError('User not found!', 400)

    const verify = bcrypt.compareSync(old_password, user.password)
    if (!verify || (new_password !== new_password_confirm)) {
        throw new HttpError('Password not match')
    }

    const hash = bcrypt.hashSync(new_password, Number(process.env.SALT));
    await updateUser({
        password: hash
    }, {
        id
    })

    return 'success'
}

async function _validateDuplicateMenu(email: OptionalString, phone: OptionalString, school_id?: OptionalString, entity?: keyof typeof UserEntity): Promise<any> {
    const findExist = await findExistIdentifier(
        email,
        phone,
        school_id,
        entity
    )

    if (findExist) throw new HttpError('Email or phone number already exist', 400);

    return true
}

async function setFcmToken(payload: any, user_data?: any): Promise<any> {
    const updated = await SchoolFcmTokenModel.upsertSchoolFcmToken({
        school_id_user_id: {
            user_id: user_data?.user_id,
            school_id: user_data?.school_id
        }
    }, {
        user_id: user_data?.user_id,
        school_id: user_data?.school_id,
        token: payload?.fcm_token
    }, {
        token: payload?.fcm_token
    })

    return updated
}

async function getUserPassword(payload: GetUserPasswordSchema): Promise<any> {
    const {
        entity_id,
        entity,
        school_id
    } = payload

    const userExists = await findUserDetail({
        entity_id: entity_id,
        entity,
        school_id
    })

    if (!userExists) {
        throw new HttpError('User Not Found', 400)
    }

    return {
        username: userExists?.username,
        passotp: userExists?.passotp
    }
}

async function regeneratePassword(payload: GetUserPasswordSchema, user_data?: any): Promise<any> {
    const {
        student_id,
        entity_id,
        entity,
        school_id
    } = payload

    if (entity_id) {
        const userExists = await findUserDetail({
            entity_id: entity_id,
            entity,
            school_id
        })

        if (!userExists) {
            throw new HttpError('User Not Found', 400)
        }

        const password = generateRandomPasswordNumber(Number(process?.env?.PASSWORD_RANDOM_LENGTH) ?? 0);
        const hash = bcrypt.hashSync(password, Number(process.env.SALT));

        return updateUser({
            password: hash,
            passotp: password,
            updated_by: user_data.user_id,
        }, {
            id: userExists?.id
        })
    } else if (student_id) {
        const studentResp = await apiClient({
            method: 'GET',
            url: process.env.STUDENT_SERVICE_HOST + `/student/internal/${student_id}`,
        })

        if (!studentResp?.success) {
            throw new HttpError('Student Not Found', 400)
        }

        const student = studentResp?.success ? studentResp?.data : {}
        const father = student?.guardians ? student?.guardians.find((g: any) => g.relationship === 'FATHER') : null;

        if (father?.parent?.email === null || father?.parent?.email === undefined || (typeof father?.parent?.email === "string" && father?.parent?.email.trim() === "")) {
            throw new HttpError('Tidak bisa me generate ulang user dan password, karena Email Ayah tidak ditemukan. Silahkan periksa kembali data anda!!', 400)
        }

        const entity_id = father?.id || "";

        let userExists = null
        userExists = await findUserDetail({
            entity_id: entity_id,
            entity: 'ORANG_TUA'
        })

        if (!userExists) {
            userExists = await findUserDetail({
                email: father?.parent?.email,
                entity: 'ORANG_TUA'
            })
        }

        let username = "";
        let passotp = "";
        let userResult = null;
        let validPhone = "";
        if (userExists) {
            validPhone = await validatePhoneNumber(userExists?.phone_number || "");
            if (validPhone === 'NOT_VALID') {
                throw new HttpError('Nomor Handphone tidak valid. Silahkan periksa kembali data anda!!', 400)
            }

            const password = generateRandomPasswordNumber(Number(process?.env?.PASSWORD_RANDOM_LENGTH) ?? 0);
            const hash = bcrypt.hashSync(password, Number(process.env.SALT));

            userResult = await updateUser({
                password: hash,
                passotp: password,
                entity_id: entity_id,
                updated_by: user_data.user_id,
            }, {
                id: userExists?.id
            })

            username = userExists?.username || "";
            passotp = password;
        } else {
            validPhone = await validatePhoneNumberSanitazed(student?.phone_number || "0000");
            if (validPhone === 'NOT_VALID') {
                throw new HttpError('Nomor Handphone tidak valid. Silahkan periksa kembali data anda!!', 400)
            }

            const password = generateRandomPasswordNumber(Number(process?.env?.PASSWORD_RANDOM_LENGTH) ?? 0);
            const hash = bcrypt.hashSync(password, Number(process.env.SALT));

            username = father?.parent?.email.split('@')[0];
            passotp = password;
            const userData: UserUncheckedCreateInput = {
                username: username,
                email: father?.parent?.email || '',
                phone_number: validPhone,
                entity: 'ORANG_TUA' as UserEntity,
                entity_id: entity_id,
                name: father?.parent?.name || '',
                school_id: student?.school_id || '',
                password: hash,
                email_verified: false,
                status: 1,
                passotp: password,
                created_by: user_data?.user_id || 'System',
            }

            userResult = await createUser(userData);
        }

        const templateResp = await apiClient({
            method: 'GET',
            url: process.env.SCHOOL_SERVICE_HOST + `/template/internal/code/WA_RESEND_CREDENTIAL_USER`,
            payload: {
                school_id: student?.school_id,
                payload: 'true'
            },
        })

        let template = templateResp?.data?.template ? sanitizeExamCardTemplate(templateResp?.data?.template) : "";

        template = template
            .replace('[SANTRI_NAME]', student?.name || '-')
            .replace('[NISN_NUMBER]', student?.nisn || '-')
            .replace('[USERNAME]', username || '-')
            .replace('[PASSWORD]', passotp || '-')
            .replace('[BASE_PUBLIC_URL]', process.env.BASE_PUBLIC_URL || '-')

        await apiClient({
            method: 'POST',
            url: process.env.MASTER_SERVICE_HOST + '/wa',
            payload: {
                type: 'SEND_CREDENTIAL_USER',
                receiver: validPhone,
                message: template
            },
        })

        return userResult;
    }
}

async function sendCredentialWa(payload: any): Promise<any> {
    const {
        student_id,
        entity
    } = payload

    const student = await apiClient({
        method: 'GET',
        url: process.env.STUDENT_SERVICE_HOST + `/student/internal/${student_id}`,
    })

    if (!student?.success) {
        throw new HttpError('Student Not Found', 400)
    }

    const entity_id = student?.data?.guardians ? student?.data?.guardians[0]?.id : "";

    const userExists = await findUserDetail({
        entity_id: entity_id,
        entity: entity
    })

    if (!userExists) {
        throw new HttpError('User Not Found', 400)
    }

    const validPhone = await validatePhoneNumber(userExists?.phone_number || "");

    const templateResp = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/template/internal/code/WA_RESEND_CREDENTIAL_USER`,
        payload: {
            school_id: student?.data?.school_id,
            payload: 'true'
        },
    })

    let template = templateResp?.data?.template ? sanitizeExamCardTemplate(templateResp?.data?.template) : "";

    template = template
        .replace('[SANTRI_NAME]', student?.data?.name || '-')
        .replace('[NISN_NUMBER]', student?.data?.nisn || '-')
        .replace('[USERNAME]', userExists?.username || '-')
        .replace('[PASSWORD]', userExists?.passotp || '-')
        .replace('[BASE_PUBLIC_URL]', process.env.BASE_PUBLIC_URL || '-')

    const sendWaResp = await apiClient({
        method: 'POST',
        url: process.env.MASTER_SERVICE_HOST + '/wa',
        payload: {
            type: 'SEND_CREDENTIAL_USER',
            receiver: validPhone,
            message: template
        },
    })

    return {
        template,
        wa_status: sendWaResp?.success ? 'SENT' : 'FAILED'
    }
}

const userService = {
    getList,
    getListInternal,
    create,
    detail,
    updateInternal,
    update,
    deleteUser,
    deleteUserInternal,
    getUserPermissionMenu,
    setFcmToken,
    getUserPassword,
    regeneratePassword,
    sendCredentialWa,
    updateUserPassword,
}

export default userService