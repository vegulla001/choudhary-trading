import { ApiProperty } from "@nestjs/swagger";
import { z } from "zod";

export const CreateTripCommissionSchema = z
  .object({
    agentId: z
      .number()
      .int()
      .positive(),

    role: z.enum([
      "SUPPLIER_AGENT",
      "SELLER_AGENT",
    ]),

    partyId: z
      .number()
      .int()
      .positive(),

    amount: z
      .number()
      .nonnegative(),

    sourceId: z
      .number()
      .int()
      .positive()
      .optional(),

    destinationId: z
      .number()
      .int()
      .positive()
      .optional(),
  })
  .superRefine((data, ctx) => {
    // Supplier commission
    if (data.role === "SUPPLIER_AGENT") {
      if (!data.sourceId) {
        ctx.addIssue({
          code: "custom",
          path: ["sourceId"],
          message:
            "sourceId is required for supplier commission",
        });
      }

      if (data.destinationId) {
        ctx.addIssue({
          code: "custom",
          path: ["destinationId"],
          message:
            "destinationId cannot be used for supplier commission",
        });
      }
    }

    // Seller commission
    if (data.role === "SELLER_AGENT") {
      if (!data.destinationId) {
        ctx.addIssue({
          code: "custom",
          path: ["destinationId"],
          message:
            "destinationId is required for seller commission",
        });
      }

      if (data.sourceId) {
        ctx.addIssue({
          code: "custom",
          path: ["sourceId"],
          message:
            "sourceId cannot be used for seller commission",
        });
      }
    }
  });

export type CreateTripCommissionDto =
  z.infer<typeof CreateTripCommissionSchema>;
  
export const CreateTripSchema = z.object({
  tripDate: z.string().date(),

  truckId: z
    .number()
    .int()
    .positive(),

  transportAmount: z
    .number()
    .nonnegative()
    .default(0),

  otherCosts: z
    .number()
    .nonnegative()
    .default(0),

  sources: z
    .array(
      z.object({
        partyId: z.number().int().positive(),
        weight: z.number().positive(),
        rate: z.number().nonnegative(),
        label: z.string().trim().min(1),
      }),
    )
    .min(1, "At least one source is required"),

  destinations: z
    .array(
      z.object({
        partyId: z.number().int().positive(),
        weight: z.number().positive(),
        rate: z.number().nonnegative(),
        label: z.string().trim().min(1),
      }),
    )
    .min(1, "At least one destination is required"),

  commissions: z
    .array(CreateTripCommissionSchema)
    .min(1, "At least one commission is required"),
});

export type CreateTripDto = z.infer<typeof CreateTripSchema>;

class TripSourceSwaggerDto {
  @ApiProperty({
    example: 1,
    description: 'Source business party ID',
  })
  sourceId!: number;
}

class TripDestinationSwaggerDto {
  @ApiProperty({
    example: 10,
    description: 'Destination business party ID',
  })
  destinationId!: number;
}

class TripCommissionSwaggerDto {
  @ApiProperty({
    example: 1000,
    description: 'Commission amount',
  })
  amount!: number;
}

export class CreateTripSwaggerDto {
  @ApiProperty({
    description: 'Date of the trip',
    example: '2026-08-16',
    type: String,
    format: 'date',
  })
  tripDate!: string;

  @ApiProperty({
    description: 'Truck ID',
    example: 5,
    type: Number,
  })
  truckId!: number;

  @ApiProperty({
    description: 'Transport amount',
    example: 15000,
    type: Number,
    required: false,
  })
  transportAmount?: number;

  @ApiProperty({
    description: 'Other costs',
    example: 500,
    type: Number,
    required: false,
  })
  otherCosts?: number;

  @ApiProperty({
    description: 'At least one source is required',
    type: [TripSourceSwaggerDto],
    minItems: 1,
    example: [
      {
        sourceId: 1,
      },
    ],
  })
  sources!: TripSourceSwaggerDto[];

  @ApiProperty({
    description: 'At least one destination is required',
    type: [TripDestinationSwaggerDto],
    minItems: 1,
    example: [
      {
        destinationId: 10,
      },
    ],
  })
  destinations!: TripDestinationSwaggerDto[];

  @ApiProperty({
    description: 'At least one commission is required',
    type: [TripCommissionSwaggerDto],
    minItems: 1,
    example: [
      {
        amount: 1000,
      },
    ],
  })
  commissions!: TripCommissionSwaggerDto[];
}

export const UpdateTripSchema = z.object({
  tripDate: z.coerce.date().optional(),

  truckId: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  transportAmount: z.coerce
    .number()
    .nonnegative()
    .optional(),

  otherCosts: z.coerce
    .number()
    .nonnegative()
    .optional(),
});

export type UpdateTripDto =
  z.infer<typeof UpdateTripSchema>;

export const CreateTripSourceSchema = z.object({
  partyId: z
    .number()
    .int()
    .positive("Party ID must be a positive number"),

  weight: z
    .number()
    .positive("Weight must be greater than zero"),

  rate: z
    .number()
    .nonnegative("Rate cannot be negative"),

  label: z
    .string()
    .trim()
    .min(1, "Label is required")
    .max(100, "Label is too long"),
});

export type CreateTripSourceDto = z.infer<
  typeof CreateTripSourceSchema
>;

export const UpdateTripSourceSchema = z
  .object({
    partyId: z
      .number()
      .int()
      .positive()
      .optional(),

    weight: z
      .number()
      .positive("Weight must be greater than zero")
      .optional(),

    rate: z
      .number()
      .nonnegative("Rate cannot be negative")
      .optional(),

    label: z
      .string()
      .trim()
      .min(1, "Label cannot be empty")
      .max(100, "Label is too long")
      .optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field is required",
    },
  );

export type UpdateTripSourceDto = z.infer<
  typeof UpdateTripSourceSchema
>;

export const CreateTripDestinationSchema = z.object({
  partyId: z
    .number()
    .int()
    .positive(),

  weight: z
    .number()
    .positive("Weight must be greater than zero"),

  rate: z
    .number()
    .nonnegative("Rate cannot be negative"),

  label: z
    .string()
    .trim()
    .min(1, "Label is required")
    .max(100),
});

export type CreateTripDestinationDto = z.infer<
  typeof CreateTripDestinationSchema
>;

export const UpdateTripDestinationSchema = z
  .object({
    partyId: z
      .number()
      .int()
      .positive()
      .optional(),

    weight: z
      .number()
      .positive("Weight must be greater than zero")
      .optional(),

    rate: z
      .number()
      .nonnegative("Rate cannot be negative")
      .optional(),

    label: z
      .string()
      .trim()
      .min(1, "Label cannot be empty")
      .max(100)
      .optional(),
  })
  .refine(
    (data) => Object.keys(data).length > 0,
    {
      message: "At least one field is required",
    },
  );

export type UpdateTripDestinationDto = z.infer<
  typeof UpdateTripDestinationSchema
>;

export const UpdateTripCommissionSchema = z.object({
  agentId: z
    .number()
    .int()
    .positive()
    .optional(),

  role: z
    .enum([
      "SUPPLIER_AGENT",
      "SELLER_AGENT",
    ])
    .optional(),

  partyId: z
    .number()
    .int()
    .positive()
    .optional(),

  amount: z
    .number()
    .nonnegative("Amount cannot be negative")
    .optional(),

  sourceId: z
    .number()
    .int()
    .positive()
    .nullable()
    .optional(),

  destinationId: z
    .number()
    .int()
    .positive()
    .nullable()
    .optional(),
});

export type UpdateTripCommissionDto = z.infer<
  typeof UpdateTripCommissionSchema
>;

export const DashboardQuerySchema = z.object({
  fromDate: z.string().date().optional(),

  toDate: z.string().date().optional(),

  truckId: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  createdById: z.coerce
    .number()
    .int()
    .positive()
    .optional(),

  type: z
    .enum(["SUPPLIER", "SELLER"])
    .optional(),
});

export type DashboardQueryDto = z.infer<
  typeof DashboardQuerySchema
>;