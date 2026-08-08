import { Role } from "@prisma/client";
import { z } from "zod";

export const UpdateRoleSchema = z.object({
  role: z.enum(Role),
});

export type UpdateRoleDto = z.infer<typeof UpdateRoleSchema>;