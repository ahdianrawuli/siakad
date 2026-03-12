import { PrismaClient } from "../generated/client";
import {
    ConfigListsWhereInput,
    ConfigListsUncheckedCreateInput,
    ConfigListsUncheckedUpdateInput,
    ConfigListsWhereUniqueInput,
} from "../types/prisma.types"

const prisma = new PrismaClient();

async function getAllConfig(condition?: ConfigListsWhereInput): Promise<any> {
    return prisma.config_lists.findMany({
        where: condition
    })
}

async function getDetail(condition: ConfigListsWhereInput): Promise<any> {
    return prisma.config_lists.findFirst({
        where: condition
    })
}

async function createConfig(payload: ConfigListsUncheckedCreateInput): Promise<any> {
    return prisma.config_lists.create({
        data: payload
    })
}

async function updateConfig(payload: ConfigListsUncheckedUpdateInput, condition: ConfigListsWhereUniqueInput): Promise<any> {
    return prisma.config_lists.update({
        data: payload,
        where: condition
    })
}

const configModel = {
    getAllConfig,
    getDetail,
    createConfig,
    updateConfig
}

export default configModel