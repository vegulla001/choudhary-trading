import { z } from "zod";

export const TripQuerySchema = z.object({
  page: z.coerce
    .number()
    .int()
    .positive()
    .default(1),

  limit: z.coerce
    .number()
    .int()
    .positive()
    .max(100)
    .default(20),

  truckId: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  createdById: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  fromDate: z
    .string()
    .date()
    .optional(),

  toDate: z
    .string()
    .date()
    .optional(),

  search: z
    .string()
    .trim()
    .min(1)
    .optional(),
});

export type TripQueryDto = z.infer<
  typeof TripQuerySchema
>;