import { z } from 'zod';

export const paginatedQuerySchema = z.object({
  page: z.number().int().min(1).optional(),
  limit: z.number().int().min(1).max(250).optional(),
});

export const paginatedMetaSchema = z.object({
  page: z.number(),
  take: z.number(),
  itemCount: z.number(),
  pageCount: z.number(),
  hasPreviousPage: z.boolean(),
  hasNextPage: z.boolean(),
});

export const paginatedSchema = <T extends z.ZodType>(item: T) =>
  z.object({
    data: z.array(item),
    meta: paginatedMetaSchema,
  });
