import { PrismaClient } from "../generated/client";
import {
    waReportCreateInput,
} from '../types/prisma.types';

const prisma = new PrismaClient();

async function createWaReport(payload: waReportCreateInput) {
    return prisma.wa_record.create({
        data: payload
    })
}

export {
    createWaReport
}