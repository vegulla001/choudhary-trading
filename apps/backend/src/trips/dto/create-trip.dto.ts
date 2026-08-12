import { z } from "zod";

export const CreateTripSchema = z.object({
  tripDate: z.coerce.date({
    error: "Valid trip date is required",
  }),

  truckId: z
    .number()
    .int()
    .positive("Truck ID must be a positive number"),

  transportAmount: z
    .number()
    .nonnegative("Transport amount cannot be negative"),

  otherCosts: z
    .number()
    .nonnegative("Other costs cannot be negative"),
});

export type CreateTripDto = z.infer<typeof CreateTripSchema>;