import { GetListSchema, DetailByCodeSchema, UpdateSchema } from "../validations/template.schema";

import HttpError from "../utils/error-handler.utils"
import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils";
import { findTemplatesWithCondition, findTemplate, updateTemplate } from "../models/template.model";
import { findSchool } from "../models/school.model";

import { TemplateWhereInput, TemplateUncheckedUpdateInput } from "../types/prisma.types";

async function getList(params: GetListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort, 'id')

    const where: TemplateWhereInput = {
        ...(school_id && {
            school_id: school_id
        }),
        ...(search && {
            code: {
                contains: search,
                mode: 'insensitive',
            },
        }),
    };

    let [count, templates] = await findTemplatesWithCondition(where, qSort, pagination)

    const items = (templates || []).map((template) => ({
        ...template,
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

async function detail(id: number): Promise<any> {
    const selectedTemplate = await findTemplate({
        id: id
    });

    if (!selectedTemplate) {
        throw new HttpError('Template not found', 400)
    }

    return selectedTemplate
}

async function detailByCode(code: string, school_id?: string): Promise<any> {
    const where: TemplateWhereInput = {
        code: code,
    };

    if (school_id) {
        where.school_id = school_id
    }
    
    const selectedTemplate = await findTemplate(
        where
    );

    if (!selectedTemplate) {
        throw new HttpError('Template not found', 400)
    }

    return selectedTemplate
}

async function update(payload: UpdateSchema, id: number, user_data: any): Promise<any> {
    const {
        template,
    } = payload

    const {
        user_id,
        school_id,
    } = user_data

    const selectedSchool = await findSchool({
        id: school_id
    });

    if (!selectedSchool) {
        throw new HttpError('Selected data not found', 400)
    }

    const findTemplate = await _validateTemplate(id)
    if (!findTemplate) {
        throw new HttpError('Template not found', 400);
    }

    return updateTemplate({
        ...payload,
    }, {
        id
    })
}

async function _validateTemplate(id: number): Promise<any> {
    return findTemplate({
        id
    })
}


const templateService = {
    getList,
    detail,
    detailByCode,
    update
}

export default templateService;