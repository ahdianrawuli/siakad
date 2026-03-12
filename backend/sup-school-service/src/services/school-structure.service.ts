import { store } from "../models/school-structure.model";
import { CreateSchema, SchoolStructureInput } from "../validations/school-structure.schema";
import teacherService from "../services/teacher.service";
import staffService from "../services/staff.service";
import { findTeacher } from "../models/teacher.model";
import { findStaff } from "../models/staff.model";

async function create(payload: CreateSchema[], user_data: any): Promise<void> {
    for (const item of payload) {
        await insertNodeRecursively(item, null, user_data);
    }
}

async function insertNodeRecursively(item: any, parentId: string | null, user_data: any): Promise<void> {
    const [entityId, entity] = await _getTeacherOrStaffByNip(item.nip);

    const dataInsert = {
        [entity]: entityId,
        title: item.title,
        description: item.description,
        school_id: user_data.school_id,
        parent_id: parentId,
    };

    const row = await store(dataInsert);

    const currentId = row.id; // Ambil id untuk jadi parent anak-anaknya

    if (item.children && item.children.length > 0) {
        for (const child of item.children) {
            await insertNodeRecursively(child, currentId, user_data);
        }
    }
}

async function _getTeacherOrStaffByNip(nip: string): Promise<[any, 'teacher_id' | 'staff_id']> {
    const teacher = await findTeacher({
        nip
    })

    if (teacher) return [teacher.id, 'teacher_id']

    const staff = await findStaff({
        nip
    })

    return [staff.id, 'staff_id']
}

export default {
    create,
}
