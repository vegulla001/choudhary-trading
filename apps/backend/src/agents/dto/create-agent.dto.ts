import { z } from "zod";

export const CreateAgentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Agent name is required")
    .max(100),

  phone: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Phone must be 10 digits")
    .optional(),

  address: z
    .string()
    .trim()
    .max(255)
    .optional(),
});

export type CreateAgentDto = z.infer<
  typeof CreateAgentSchema
>;

export const UpdateAgentSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .optional(),

    phone: z
      .string()
      .trim()
      .regex(/^\d{10}$/, "Phone must be 10 digits")
      .optional(),

    address: z
      .string()
      .trim()
      .max(255)
      .optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field is required",
    },
  );

export type UpdateAgentDto = z.infer<
  typeof UpdateAgentSchema
>;