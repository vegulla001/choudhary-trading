import { z } from "zod";
import { ApiProperty } from '@nestjs/swagger';

export const CreateTruckSchema = z.object({
  registration: z
    .string()
    .trim()
    .min(1, "Truck registration is required")
    .max(20, "Truck registration is too long"),
});

export type CreateTruckDto = z.infer<typeof CreateTruckSchema>;

export class CreateTruckSwaggerDto {
  @ApiProperty({
    description: 'Truck registration number',
    example: 'TS09AB1234',
    minLength: 1,
    maxLength: 20,
  })
  registration!: string;
}