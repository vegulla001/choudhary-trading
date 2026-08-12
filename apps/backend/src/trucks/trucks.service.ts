import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { PrismaService } from "../prisma/prisma.service";
import { CreateTruckDto } from "./dto/create-truck.dto";

@Injectable()
export class TrucksService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTruckDto) {
    const existing = await this.prisma.truck.findUnique({
      where: {
        registration: dto.registration,
      },
    });

    if (existing) {
      throw new ConflictException(
        "Truck with this registration already exists",
      );
    }

    return this.prisma.truck.create({
      data: {
        registration: dto.registration,
      },
    });
  }

  async findAll() {
    return this.prisma.truck.findMany({
      orderBy: {
        registration: "asc",
      },
    });
  }

  async findOne(id: number) {
    const truck = await this.prisma.truck.findUnique({
      where: {
        id,
      },
    });

    if (!truck) {
      throw new NotFoundException("Truck not found");
    }

    return truck;
  }

  async findByRegistration(registration: string) {
    const truck = await this.prisma.truck.findUnique({
      where: {
        registration,
      },
    });

    if (!truck) {
      throw new NotFoundException("Truck not found");
    }

    return truck;
  }

  async remove(id: number) {
    await this.findOne(id);

    const tripCount = await this.prisma.trip.count({
      where: {
        truckId: id,
      },
    });

    if (tripCount > 0) {
      throw new ConflictException(
        "Cannot delete truck because trips are associated with it",
      );
    }

    return this.prisma.truck.delete({
      where: {
        id,
      },
    });
  }
}