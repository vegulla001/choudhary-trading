import { z } from "zod";

export const UpdateStatusSchema = z.object({
  isActive: z.boolean(),
});

export type UpdateStatusDto = z.infer<typeof UpdateStatusSchema>;