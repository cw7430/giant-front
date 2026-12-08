import { z } from 'zod';

const sortOrder = z.enum(['ASC', 'DESC'] as const);

export const pageRequestSchema = <T extends z.ZodEnum>(
  sortPath: T,
) =>
  z.object({
    page: z.number(),
    size: z.number(),
    blockSize: z.number(),
    sortPath: sortPath,
    sortOrder: sortOrder,
  });

export const pageResponseSchema = <T extends z.ZodType>(content: T) =>
  z.object({
    totalElements: z.number(),
    totalPages: z.number(),
    currentPage: z.number(),
    size: z.number(),
    startPage: z.number(),
    endPage: z.number(),
    hasNext: z.boolean(),
    hasPrevious: z.boolean(),
    contents: z.array(content),
  });

export type SortOrder = z.infer<typeof sortOrder>;

export type PageResponseDto<T> = z.infer<
  ReturnType<typeof pageResponseSchema<z.ZodType<T>>>
>;
