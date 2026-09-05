import { z } from "zod";

export const TripQuerySchema = z.object({
  // ------------------------------------------
  // PAGINATION
  // ------------------------------------------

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

  // ------------------------------------------
  // TRUCK FILTER
  // ------------------------------------------

  truckId: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  // ------------------------------------------
  // CREATOR FILTER
  // ------------------------------------------

  createdById: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  // ------------------------------------------
  // SOURCE FILTER
  // ------------------------------------------

  sourceId: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  // ------------------------------------------
  // DESTINATION FILTER
  // ------------------------------------------

  destinationId: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  // ------------------------------------------
  // DATE FILTER
  // ------------------------------------------

  fromDate: z
    .string()
    .date()
    .optional(),

  toDate: z
    .string()
    .date()
    .optional(),

  // ------------------------------------------
  // SEARCH
  // ------------------------------------------

  search: z
    .string()
    .trim()
    .min(1)
    .optional(),
});

export type TripQueryDto = z.infer<
  typeof TripQuerySchema
>;