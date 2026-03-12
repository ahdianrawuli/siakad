import z from 'zod'
import { FindByIdSchema, GlobalGetListSchema } from './global.schema';

const GetListSchema = GlobalGetListSchema;
type GetListSchema = z.infer<typeof GetListSchema>;

const CreateDormitoryRoomBaseSchema = z.object({
    name: z.string(),
});

type CreateDormitoryRoomBaseSchema = z.infer<typeof CreateDormitoryRoomBaseSchema>;

const CreateDormitorySchema = z.object({
    name: z.string(),
    unit_id: z.string(),
    teacher_id: z.string(),
    rooms: z.array(CreateDormitoryRoomBaseSchema),
});

type CreateDormitorySchema = z.infer<typeof CreateDormitorySchema>;

const CreateDormitoryRoomSchema = CreateDormitoryRoomBaseSchema.extend({
    dormitory_id: z.string()
})

type CreateDormitoryRoomSchema = z.infer<typeof CreateDormitoryRoomSchema>;

const ByIdSchema = FindByIdSchema;
type ByIdSchema = z.infer<typeof ByIdSchema>;

const UpdateDormitorySchema = z.object({
    name: z.string(),
    unit_id: z.string(),
    teacher_id: z.string(),
});
type UpdateDormitorySchema = z.infer<typeof UpdateDormitorySchema>;

const UpdateDormitoryRoomSchema = CreateDormitoryRoomSchema;
type UpdateDormitoryRoomSchema = z.infer<typeof UpdateDormitoryRoomSchema>;

const AddDormitoryRoomStudentSchema = z.object({
    student_id: z.array(z.string()),
    dormitory_room_id: z.string(),
})

type AddDormitoryRoomStudentSchema = z.infer<typeof AddDormitoryRoomStudentSchema>;

const CreateDormitoryUnitSchema = z.object({
    name: z.string(),
    school_id: z.string(),
});

type CreateDormitoryUnitSchema = z.infer<typeof CreateDormitoryUnitSchema>;

const UpdateDormitoryUnitSchema = z.object({
    name: z.string(),
});

type UpdateDormitoryUnitSchema = z.infer<typeof UpdateDormitoryUnitSchema>;

export {
    GetListSchema,
    CreateDormitoryRoomSchema,
    CreateDormitorySchema,
    ByIdSchema,
    UpdateDormitorySchema,
    UpdateDormitoryRoomSchema,
    AddDormitoryRoomStudentSchema,
    CreateDormitoryUnitSchema,
    UpdateDormitoryUnitSchema,
}