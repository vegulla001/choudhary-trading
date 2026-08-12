import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { PrismaService } from "../prisma/prisma.service";

import { CreateBusinessPartyDto } from "./dto/create-business-party.dto";

@Injectable()
export class BusinessPartiesService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // ==========================================
  // CREATE
  // ==========================================

  async create(dto: CreateBusinessPartyDto) {
    const existing = await this.prisma.businessParty.findUnique({
      where: {
        name: dto.name,
      },
    });

    if (existing) {
      throw new ConflictException(
        "Business party already exists",
      );
    }

    return this.prisma.businessParty.create({
      data: {
        name: dto.name,
        type: dto.type,
        phone: dto.phone,
        address: dto.address,
      },
    });
  }

  // ==========================================
  // GET ALL
  // ==========================================

  async findAll() {
    return this.prisma.businessParty.findMany({
      orderBy: {
        id: "asc",
      },
    });
  }

  // ==========================================
  // GET SUPPLIERS
  // ==========================================

  async findSuppliers() {
    return this.prisma.businessParty.findMany({
      where: {
        type: {
          in: ["SUPPLIER", "BOTH"],
        },
      },
      orderBy: {
        id: "asc",
      },
    });
  }

  // ==========================================
  // GET SELLERS
  // ==========================================

  async findSellers() {
    return this.prisma.businessParty.findMany({
      where: {
        type: {
          in: ["SELLER", "BOTH"],
        },
      },
      orderBy: {
        id: "asc",
      },
    });
  }

  // ==========================================
  // GET ONE
  // ==========================================

  async findOne(id: string) {
    const partyId = Number(id);

    if (!Number.isInteger(partyId) || partyId <= 0) {
      throw new BadRequestException("Invalid business party ID");
    }

    const party = await this.prisma.businessParty.findUnique({
      where: {
        id: partyId,
      },
    });

    if (!party) {
      throw new NotFoundException(
        "Business party not found",
      );
    }

    return party;
  }

  // ==========================================
  // DELETE
  // ==========================================

  async remove(id: string) {
    const partyId = Number(id);

    if (!Number.isInteger(partyId) || partyId <= 0) {
      throw new BadRequestException("Invalid business party ID");
    }

    const party = await this.prisma.businessParty.findUnique({
      where: {
        id: partyId,
      },
    });

    if (!party) {
      throw new NotFoundException(
        "Business party not found",
      );
    }

    await this.prisma.businessParty.delete({
      where: {
        id: partyId,
      },
    });

    return {
      message: "Business party deleted successfully",
    };
  }
}