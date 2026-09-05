import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from "@nestjs/common";
import { TrucksService } from "./trucks.service";
import { CreateTruckDto, CreateTruckSchema, CreateTruckSwaggerDto } from "./dto/create-truck.dto";
import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";
import { SessionGuard } from "../auth/guards/session.guard";
import { ApiBody, ApiOperation, ApiResponse } from "@nestjs/swagger";

@Controller("trucks")
@UseGuards(SessionGuard)
export class TrucksController {
  constructor(private readonly trucksService: TrucksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a truck' })
  @ApiBody({ type: CreateTruckSwaggerDto })
  @ApiResponse({
    status: 201,
    description: 'Truck created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid truck registration',
  })
  async create(
    @Body(new ZodValidationPipe(CreateTruckSchema))
    dto: CreateTruckDto,
  ) {
    return this.trucksService.create(dto);
  }

  @Get()
  async findAll() {
    return this.trucksService.findAll();
  }

  @Get("registration/:registration")
  async findByRegistration(
    @Param("registration")
    registration: string,
  ) {
    return this.trucksService.findByRegistration(registration);
  }

  @Get(":id")
  async findOne(
    @Param("id", ParseIntPipe)
    id: number,
  ) {
    return this.trucksService.findOne(id);
  }

  @Delete(":id")
  async remove(
    @Param("id", ParseIntPipe)
    id: number,
  ) {
    return this.trucksService.remove(id);
  }
}