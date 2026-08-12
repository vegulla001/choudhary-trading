import { z } from "zod";

export const CreateBusinessPartySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Party name is required")
    .max(100, "Party name is too long"),

  type: z.enum(["SUPPLIER", "SELLER", "BOTH"]),

  phone: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Phone must be exactly 10 digits")
    .optional(),

  address: z
    .string()
    .trim()
    .max(500, "Address is too long")
    .optional(),
});

export type CreateBusinessPartyDto = z.infer<
  typeof CreateBusinessPartySchema
>;