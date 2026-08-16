import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Req,
  UnauthorizedException,
  UseGuards,
} from "@nestjs/common";

import { TripsService } from "./trips.service";

import {
  CreateTripCommissionDto,
  CreateTripCommissionSchema,
  CreateTripDestinationDto,
  CreateTripDestinationSchema,
  CreateTripDto,
  CreateTripSchema,
  CreateTripSourceDto,
  CreateTripSourceSchema,
  DashboardQueryDto,
  DashboardQuerySchema,
  UpdateTripCommissionDto,
  UpdateTripCommissionSchema,
  UpdateTripDestinationDto,
  UpdateTripDestinationSchema,
  UpdateTripDto,
  UpdateTripSchema,
  UpdateTripSourceDto,
  UpdateTripSourceSchema,
} from "./dto/create-trip.dto";

import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";

import { SessionGuard } from "../auth/guards/session.guard";

import { AuthRequest } from "../auth/interfaces/auth-user.interface";
import { TripQueryDto, TripQuerySchema } from "./dto/trip-query.dto";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../auth/decorators/roles.decorator.ts";
import { Role } from "@prisma/client";
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from "@nestjs/swagger";

@ApiTags("Trips")
@ApiBearerAuth()
@Controller("trips")
@UseGuards(SessionGuard)
export class TripsController {
  constructor(
    private readonly tripsService: TripsService,
  ) {}

  // ==========================================
  // CREATE
  // ==========================================
  @UseGuards(SessionGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.MANAGER, Role.OPERATOR)
  @Post()
  @ApiOperation({
    summary: "Create a trip",
  })
  @ApiBody({
    schema: {
      type: "object",
      required: [
        "tripDate",
        "truckId",
      ],
      properties: {
        tripDate: {
          type: "string",
          format: "date",
          example: "2026-08-16",
        },

        truckId: {
          type: "integer",
          example: 5,
        },

        transportAmount: {
          type: "number",
          example: 15000,
        },

        otherCosts: {
          type: "number",
          example: 500,
        },
      },
    },
  })
  async create(
    @Body(new ZodValidationPipe(CreateTripSchema))
    dto: CreateTripDto,

    @Req() req: AuthRequest,
  ) {
    if (!req.user) {
      throw new UnauthorizedException(
        "Not authenticated",
      );
    }

    return this.tripsService.create(
      dto,
      req.user.id,
    );
  }

  // ==========================================
  // GET MY TRIPS
  // ==========================================

  @Get("my")
  async findMyTrips(
    @Req() req: AuthRequest,
  ) {
    return this.tripsService.findMyTrips(
      req.user.id,
    );
  }

  // ==========================================
  // GET TRIPS BY USER
  // ==========================================

  @Get("user/:userId")
  async findByUser(
    @Param("userId", ParseIntPipe)
    userId: number,
  ) {
    return this.tripsService.findByUser(userId);
  }

  // ==========================================
  // ADD SUPPLIER TO TRIP
  // ==========================================

  @Post(":tripId/sources")
  async addSource(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Body(
      new ZodValidationPipe(
        CreateTripSourceSchema,
      ),
    )
    dto: CreateTripSourceDto,
  ) {
    return this.tripsService.addSource(
      tripId,
      dto,
    );
  }

  // ==========================================
  // GET ALL SUPPLIERS FOR TRIP
  // ==========================================

  @Get(":tripId/sources")
  async findSources(
    @Param("tripId", ParseIntPipe)
    tripId: number,
  ) {
    return this.tripsService.findSources(
      tripId,
    );
  }

  // ==========================================
  // GET ONE SUPPLIER FROM TRIP
  // ==========================================

  @Get(":tripId/sources/:sourceId")
  async findSource(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Param("sourceId", ParseIntPipe)
    sourceId: number,
  ) {
    return this.tripsService.findSource(
      tripId,
      sourceId,
    );
  }

  // ==========================================
  // UPDATE SUPPLIER
  // ==========================================

  @Patch(":tripId/sources/:sourceId")
  async updateSource(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Param("sourceId", ParseIntPipe)
    sourceId: number,

    @Body(
      new ZodValidationPipe(
        UpdateTripSourceSchema,
      ),
    )
    dto: UpdateTripSourceDto,
  ) {
    return this.tripsService.updateSource(
      tripId,
      sourceId,
      dto,
    );
  }

  // ==========================================
  // DELETE SUPPLIER FROM TRIP
  // ==========================================

  @Delete(":tripId/sources/:sourceId")
  async removeSource(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Param("sourceId", ParseIntPipe)
    sourceId: number,
  ) {
    return this.tripsService.removeSource(
      tripId,
      sourceId,
    );
  }

  // ==========================================
  // ADD SELLER TO TRIP
  // ==========================================

  @Post(":tripId/destinations")
  async addDestination(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Body(
      new ZodValidationPipe(
        CreateTripDestinationSchema,
      ),
    )
    dto: CreateTripDestinationDto,
  ) {
    return this.tripsService.addDestination(
      tripId,
      dto,
    );
  }

  // ==========================================
  // GET ALL SELLERS FOR TRIP
  // ==========================================

  @Get(":tripId/destinations")
  async findDestinations(
    @Param("tripId", ParseIntPipe)
    tripId: number,
  ) {
    return this.tripsService.findDestinations(
      tripId,
    );
  }

  // ==========================================
  // GET ONE SELLER
  // ==========================================

  @Get(":tripId/destinations/:destinationId")
  async findDestination(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Param("destinationId", ParseIntPipe)
    destinationId: number,
  ) {
    return this.tripsService.findDestination(
      tripId,
      destinationId,
    );
  }

  // ==========================================
  // UPDATE SELLER
  // ==========================================

  @Patch(":tripId/destinations/:destinationId")
  async updateDestination(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Param("destinationId", ParseIntPipe)
    destinationId: number,

    @Body(
      new ZodValidationPipe(
        UpdateTripDestinationSchema,
      ),
    )
    dto: UpdateTripDestinationDto,
  ) {
    return this.tripsService.updateDestination(
      tripId,
      destinationId,
      dto,
    );
  }

  // ==========================================
  // DELETE SELLER
  // ==========================================

  @Delete(":tripId/destinations/:destinationId")
  async removeDestination(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Param("destinationId", ParseIntPipe)
    destinationId: number,
  ) {
    return this.tripsService.removeDestination(
      tripId,
      destinationId,
    );
  }

  // ==========================================
  // CREATE COMMISION
  // ==========================================

  @Post(":tripId/commissions")
  async addCommission(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Body(
      new ZodValidationPipe(
        CreateTripCommissionSchema,
      ),
    )
    dto: CreateTripCommissionDto,
  ) {
    return this.tripsService.addCommission(
      tripId,
      dto,
    );
  }

  // ==========================================
  // FIND COMMISIONS FROM TRIP
  // ==========================================

  @Get(":tripId/commissions")
  async findCommissions(
    @Param("tripId", ParseIntPipe)
    tripId: number,
  ) {
    return this.tripsService.findCommissions(
      tripId,
    );
  }

  // ==========================================
  // FIND SINGLE COMMISION
  // ==========================================

  @Get(":tripId/commissions/:commissionId")
  async findCommission(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Param("commissionId", ParseIntPipe)
    commissionId: number,
  ) {
    return this.tripsService.findCommission(
      tripId,
      commissionId,
    );
  }

  // ==========================================
  // UPDATE COMMISION
  // ==========================================

  @Patch(":tripId/commissions/:commissionId")
  async updateCommission(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Param("commissionId", ParseIntPipe)
    commissionId: number,

    @Body(
      new ZodValidationPipe(
        UpdateTripCommissionSchema,
      ),
    )
    dto: UpdateTripCommissionDto,
  ) {
    return this.tripsService.updateCommission(
      tripId,
      commissionId,
      dto,
    );
  }

  // ==========================================
  // DELETE COMMISION
  // ==========================================

  @Delete(":tripId/commissions/:commissionId")
  async removeCommission(
    @Param("tripId", ParseIntPipe)
    tripId: number,

    @Param("commissionId", ParseIntPipe)
    commissionId: number,
  ) {
    return this.tripsService.removeCommission(
      tripId,
      commissionId,
    );
  }

  // ==========================================
  // GET TRIP FINANCIAL SUMMARY
  // ==========================================

  @Get(":tripId/summary")
  async getTripSummary(
    @Param("tripId", ParseIntPipe)
    tripId: number,
  ) {
    return this.tripsService.getTripSummary(
      tripId,
    );
  }

  // ==========================================
  // GET TRIP FINANCIAL SUMMARY
  // ==========================================

  @Get(":id/financial-summary")
  async getFinancialSummary(
    @Param("id", ParseIntPipe)
    id: number,
  ) {
    return this.tripsService.getFinancialSummary(
      id,
    );
  }

  // ==========================================
  // GET ALL
  // ==========================================

  @Get()
  async findAll(
    @Query(
      new ZodValidationPipe(
        TripQuerySchema,
      ),
    )
    query: TripQueryDto,
  ) {
    return this.tripsService.findAll(query);
  }

  // ==========================================
  // DASHBOARD SUMMARY
  // ==========================================

  @Get("dashboard/summary")
  async getDashboardSummary(
    @Query(
      new ZodValidationPipe(
        DashboardQuerySchema,
      ),
    )
    query: DashboardQueryDto,
  ) {
    return this.tripsService.getDashboardSummary(
      query,
    );
  }

  // ==========================================
  // DAILY DASHBOARD
  // ==========================================

  @Get("dashboard/daily")
  async getDailyDashboard(
    @Query(
      new ZodValidationPipe(
        DashboardQuerySchema,
      ),
    )
    query: DashboardQueryDto,
  ) {
    return this.tripsService.getDailyDashboard(
      query,
    );
  }

  // ==========================================
  // DASHBOARD - BY USER
  // ==========================================

  @Get("dashboard/by-user")
  async getDashboardByUser(
    @Query(
      new ZodValidationPipe(
        DashboardQuerySchema,
      ),
    )
    query: DashboardQueryDto,
  ) {
    return this.tripsService.getDashboardByUser(
      query,
    );
  }

  // ==========================================
  // DASHBOARD - BY PARTY
  // ==========================================
  @UseGuards(SessionGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.MANAGER)
  @Get("dashboard/by-party")
  async getDashboardByParty(
    @Query(
      new ZodValidationPipe(
        DashboardQuerySchema,
      ),
    )
    query: DashboardQueryDto,
  ) {
    return this.tripsService.getDashboardByParty(
      query,
    );
  }

  // ==========================================
  // GET ONE
  // ==========================================

  @Get(":id")
  async findOne(
    @Param("id", ParseIntPipe)
    id: number,
  ) {
    return this.tripsService.findOne(id);
  }

  // ==========================================
  // UPDATE ONE
  // ==========================================
  @UseGuards(SessionGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.MANAGER, Role.OPERATOR)
  @Patch(":id")
  @ApiOperation({
    summary: "Update a trip",
  })
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        tripDate: {
          type: "string",
          format: "date",
          example: "2026-08-16",
        },
        truckId: {
          type: "integer",
          example: 5,
        },
        transportAmount: {
          type: "number",
          example: 15000,
        },
        otherCosts: {
          type: "number",
          example: 500,
        },
      },
    },
  })
  async update(
    @Param("id", ParseIntPipe)
    id: number,

    @Body(
      new ZodValidationPipe(
        UpdateTripSchema,
      ),
    )
    dto: UpdateTripDto,

    @Req()
    req: AuthRequest,
  ) {
    if (!req.user) {
      throw new UnauthorizedException(
        "Not authenticated",
      );
    }

    return this.tripsService.update(
      id,
      dto,
      req.user.id,
    );
  }

  @UseGuards(SessionGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Delete(":id")
  async remove(
    @Param("id", ParseIntPipe)
    id: number,
  ) {
    return this.tripsService.remove(id);
  }
}