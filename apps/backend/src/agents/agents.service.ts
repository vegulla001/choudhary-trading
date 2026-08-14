import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { PrismaService } from "../prisma/prisma.service";

import {
  CreateAgentDto,
  UpdateAgentDto
} from "./dto/create-agent.dto";

@Injectable()
export class AgentsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // ==========================================
  // CREATE AGENT
  // ==========================================

  async create(dto: CreateAgentDto) {
    const existing =
      await this.prisma.agent.findUnique({
        where: {
          name: dto.name,
        },
      });

    if (existing) {
      throw new ConflictException(
        "Agent already exists",
      );
    }

    return this.prisma.agent.create({
      data: {
        name: dto.name,
        phone: dto.phone,
        address: dto.address,
      },
    });
  }

  // ==========================================
  // GET ALL AGENTS
  // ==========================================

  async findAll() {
    return this.prisma.agent.findMany({
      orderBy: {
        name: "asc",
      },
    });
  }

  // ==========================================
  // GET ONE AGENT
  // ==========================================

  async findOne(id: number) {
    const agent =
      await this.prisma.agent.findUnique({
        where: {
          id,
        },
      });

    if (!agent) {
      throw new NotFoundException(
        "Agent not found",
      );
    }

    return agent;
  }

  // ==========================================
  // UPDATE AGENT
  // ==========================================

  async update(
    id: number,
    dto: UpdateAgentDto,
  ) {
    await this.findOne(id);

    if (dto.name) {
      const existing =
        await this.prisma.agent.findFirst({
          where: {
            name: dto.name,
            NOT: {
              id,
            },
          },
        });

      if (existing) {
        throw new ConflictException(
          "Another agent with this name already exists",
        );
      }
    }

    return this.prisma.agent.update({
      where: {
        id,
      },

      data: {
        ...(dto.name !== undefined && {
          name: dto.name,
        }),

        ...(dto.phone !== undefined && {
          phone: dto.phone,
        }),

        ...(dto.address !== undefined && {
          address: dto.address,
        }),
      },
    });
  }

  // ==========================================
  // DELETE AGENT
  // ==========================================

  async remove(id: number) {
    await this.findOne(id);

    const commissionCount =
      await this.prisma.tripCommission.count({
        where: {
          agentId: id,
        },
      });

    if (commissionCount > 0) {
      throw new ConflictException(
        "Cannot delete agent because commissions are associated with this agent",
      );
    }

    await this.prisma.agent.delete({
      where: {
        id,
      },
    });

    return {
      message: "Agent deleted successfully",
    };
  }
}