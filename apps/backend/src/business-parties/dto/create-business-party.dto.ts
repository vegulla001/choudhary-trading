import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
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

export class CreateBusinessPartySwaggerDto {
  @ApiProperty({
    description: 'Business party name',
    example: 'ABC Traders',
    minLength: 1,
    maxLength: 100,
  })
  name!: string;

  @ApiProperty({
    description: 'Type of business party',
    enum: ['SUPPLIER', 'SELLER', 'BOTH'],
    example: 'SUPPLIER',
  })
  type!: 'SUPPLIER' | 'SELLER' | 'BOTH';

  @ApiPropertyOptional({
    description: '10-digit phone number',
    example: '9876543210',
    minLength: 10,
    maxLength: 10,
  })
  phone?: string;

  @ApiPropertyOptional({
    description: 'Business party address',
    example: 'Hyderabad, Telangana',
    maxLength: 500,
  })
  address?: string;
}