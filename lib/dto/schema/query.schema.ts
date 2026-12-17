import { z } from 'zod';
import { Sorting } from '../sorting';
import { paginatedQuerySchema } from './paginated.schema';

export const sortingSchema = z.object({
  id: z.enum(Sorting).optional(),
  createdAt: z.enum(Sorting).optional(),
  updatedAt: z.enum(Sorting).optional(),
});

export const defaultQuerySchema = paginatedQuerySchema.extend({
  id: z.array(z.number()).optional(),
  createdAt: z.iso.datetime().optional(),
  updatedAt: z.iso.datetime().optional(),
  minCreatedAt: z.iso.datetime().optional(),
  maxCreatedAt: z.iso.datetime().optional(),
  minUpdatedAt: z.iso.datetime().optional(),
  maxUpdatedAt: z.iso.datetime().optional(),
});
