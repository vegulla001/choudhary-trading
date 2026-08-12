import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";

import { TripsService } from "./trips.service";

import {
  CreateTripDto,
  CreateTripSchema,
  CreateTripSourceDto,
  CreateTripSourceSchema,
  UpdateTripSourceDto,
  UpdateTripSourceSchema,
} from "./dto/create-trip.dto";

import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";

import { SessionGuard } from "../auth/guards/session.guard";

import { AuthRequest } from "../auth/interfaces/auth-user.interface";

@Controller("trips")
@UseGuards(SessionGuard)
export class TripsController {
  constructor(
    private readonly tripsService: TripsService,
  ) {}

  // ==========================================
  // CREATE
  // ==========================================

  @Post()
  async create(
    @Body(new ZodValidationPipe(CreateTripSchema))
    dto: CreateTripDto,

    @Req() req: AuthRequest,
  ) {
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
  // GET ALL
  // ==========================================

  @Get()
  async findAll() {
    return this.tripsService.findAll();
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
}