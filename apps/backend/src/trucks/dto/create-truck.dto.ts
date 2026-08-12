import { z } from "zod";

export const CreateTruckSchema = z.object({
  registration: z
    .string()
    .trim()
    .min(1, "Truck registration is required")
    .max(20, "Truck registration is too long"),
});

export type CreateTruckDto = z.infer<typeof CreateTruckSchema>;