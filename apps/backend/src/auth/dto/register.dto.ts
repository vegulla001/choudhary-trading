import { z } from "zod";

export const RegisterSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username cannot exceed 30 characters"),

  email: z
    .email("Invalid email address")
    .trim(),
  firstName: z.string().min(2).max(50),
  lastName: z.string().max(50).optional(),
  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone number must contain exactly 10 digits"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password cannot exceed 100 characters"),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;