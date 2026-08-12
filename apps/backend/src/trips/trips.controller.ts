import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";

import { TripsService } from "./trips.service";

import {
  CreateTripDto,
  CreateTripSchema,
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