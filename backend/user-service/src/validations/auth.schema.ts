import z from 'zod'

const RegistrationSchema = z.object({
    email: z.string().email(),
    phone_number: z.string().min(10),
    name: z.string().max(50),
    password: z.string()
        .min(8, { message: 'Password must be at least 8 characters long' })
        .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, {
            message: 'Password must contain both letters and numbers',
        }),
    password_confirm: z.string(),
    entity: z.enum(['SISWA', 'ORANG_TUA', 'GURU', 'STAFF']),
    entity_id: z.string().uuid(),
    role_id: z.number().positive().nullish(),
    school_id: z.string(),
}).refine((data: any) => data.password === data.password_confirm, {
    message: 'Passwords not match',
    path: ['password_confirm'],
});

type RegistrationSchema = z.infer<typeof RegistrationSchema>

export enum LoginSourceEnum {
    CMS = "CMS",
    PUBLIC = "PUBLIC",
}

const LoginSchema = z
    .object({
        identifier: z.string(),
        password: z.string(),
        source: z.nativeEnum(LoginSourceEnum),
        school_id: z.string().optional(),
    })
    .superRefine((data, ctx) => {
        if (data.source === LoginSourceEnum.CMS && !data.school_id) {
            ctx.addIssue({
                path: ["school_id"],
                code: z.ZodIssueCode.custom,
                message: "school_id wajib diisi",
            });
        }
    });
// const LoginSchema = z.object({
//     identifier: z.string(),
//     password: z.string(),
//     source: z.nativeEnum(LoginSourceEnum),
//     school_id: z.string(),
// })

type LoginSchema = z.infer<typeof LoginSchema>

const RefreshTokenSchema = z.object({
    refresh_token: z.string(),
})

type RefreshTokenSchema = z.infer<typeof RefreshTokenSchema>

const CheckAccessSchema = z.object({
    subject: z.string(),
    action: z.string(),
})

type CheckAccessSchema = z.infer<typeof CheckAccessSchema>

export {
    RegistrationSchema,
    LoginSchema,
    RefreshTokenSchema,
    CheckAccessSchema,
}