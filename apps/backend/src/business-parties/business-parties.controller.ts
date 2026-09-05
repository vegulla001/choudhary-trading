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

import { BusinessPartiesService } from "./business-parties.service";

import {
  CreateBusinessPartyDto,
  CreateBusinessPartySchema,
  CreateBusinessPartySwaggerDto,
} from "./dto/create-business-party.dto";

import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";
import { SessionGuard } from "../auth/guards/session.guard";
import { ApiBearerAuth, ApiBody, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("Business Parties")
@ApiBearerAuth()
@Controller("business-parties")
@UseGuards(SessionGuard)
export class BusinessPartiesController {
  constructor(
    private readonly businessPartiesService: BusinessPartiesService,
  ) {}

  // ==========================================
  // CREATE
  // ==========================================

  @Post()
  @ApiOperation({
    summary: 'Create a business party',
  })
  @ApiBody({
    type: CreateBusinessPartySwaggerDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Business party created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid business party data',
  })
  async create(
    @Body(
      new ZodValidationPipe(
        CreateBusinessPartySchema,
      ),
    )
    dto: CreateBusinessPartyDto,
  ) {
    return this.businessPartiesService.create(dto);
  }

  // ==========================================
  // SUPPLIERS
  // ==========================================

  @Get("suppliers")
  async findSuppliers() {
    return this.businessPartiesService.findSuppliers();
  }

  // ==========================================
  // SELLERS
  // ==========================================

  @Get("sellers")
  async findSellers() {
    return this.businessPartiesService.findSellers();
  }

  // ==========================================
  // ALL
  // ==========================================

  @Get()
  async findAll() {
    return this.businessPartiesService.findAll();
  }

  @Get(":id/trips")
  async getTrips(
    @Param("id", ParseIntPipe)
    id: number,
  ) {
    return this.businessPartiesService.getTrips(id);
  }

  // ==========================================
  // ONE
  // ==========================================

  @Get(":id")
  async findOne(
    @Param("id") id: string,
  ) {
    return this.businessPartiesService.findOne(id);
  }

  // ==========================================
  // DELETE
  // ==========================================

  @Delete(":id")
  async remove(
    @Param("id") id: string,
  ) {
    return this.businessPartiesService.remove(id);
  }
}