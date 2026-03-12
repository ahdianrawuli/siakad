import { z } from "zod";
import { Prisma } from "../generated/client";

export const GlobalGetListSchema = z.object({
    page: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    limit: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    search: z.string().optional(),
    sort: z.string().optional(),
});

export const JsonOptionalType = z
    .unknown()
    .nullable()
    .optional()
    .transform((val) => val === null ? Prisma.JsonNull : val)

export const ByIdSchema = z.object({
    id: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
})

export const FindByIdSchema = z.object({
    id: z.string()
})