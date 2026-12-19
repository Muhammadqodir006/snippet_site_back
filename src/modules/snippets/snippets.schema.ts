import {z} from "zod";

export const listQuerySchema = z.object({
    q: z.string().trim().min(1).optional(),
    lang: z.string().trim().toLowerCase().optional(),
    tag: z.string().trim().toLowerCase().optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(12),
});

export type ListQuery = z.infer<typeof listQuerySchema>;