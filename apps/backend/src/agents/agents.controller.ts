import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { AgentsService } from "./agents.service";
import {
  CreateAgentDto,
  CreateAgentSchema,
  UpdateAgentDto,
  UpdateAgentSchema,
} from "./dto/create-agent.dto";
import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";
import { SessionGuard } from "../auth/guards/session.guard";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";

@ApiTags("Agents")
@ApiBearerAuth()
@Controller("agents")
@UseGuards(SessionGuard)
export class AgentsController {
  constructor(
    private readonly agentsService: AgentsService,
  ) {}

  // ==========================================
  // CREATE
  // ==========================================

  @Post()
  async create(
    @Body(
      new ZodValidationPipe(
        CreateAgentSchema,
      ),
    )
    dto: CreateAgentDto,
  ) {
    return this.agentsService.create(dto);
  }

  // ==========================================
  // GET ALL
  // ==========================================

  @Get()
  async findAll() {
    return this.agentsService.findAll();
  }

  // ==========================================
  // GET ONE
  // ==========================================

  @Get(":id")
  async findOne(
    @Param("id", ParseIntPipe)
    id: number,
  ) {
    return this.agentsService.findOne(id);
  }

  // ==========================================
  // UPDATE
  // ==========================================

  @Patch(":id")
  async update(
    @Param("id", ParseIntPipe)
    id: number,

    @Body(
      new ZodValidationPipe(
        UpdateAgentSchema,
      ),
    )
    dto: UpdateAgentDto,
  ) {
    return this.agentsService.update(
      id,
      dto,
    );
  }

  // ==========================================
  // DELETE
  // ==========================================

  @Delete(":id")
  async remove(
    @Param("id", ParseIntPipe)
    id: number,
  ) {
    return this.agentsService.remove(id);
  }
}