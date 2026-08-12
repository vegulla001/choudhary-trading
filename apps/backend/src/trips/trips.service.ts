import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { PrismaService } from "../prisma/prisma.service";
import { CreateTripDto } from "./dto/create-trip.dto";

@Injectable()
export class TripsService {
  constructor(private readonly prisma: PrismaService) {}

  // ==========================================
  // CREATE TRIP
  // ==========================================

  async create(dto: CreateTripDto, userId: number) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      throw new NotFoundException("User not found");
    }

    const truck = await this.prisma.truck.findUnique({
      where: {
        id: dto.truckId,
      },
    });

    if (!truck) {
      throw new NotFoundException("Truck not found");
    }

    try {
      return await this.prisma.trip.create({
        data: {
          tripDate: dto.tripDate,
          truckId: dto.truckId,
          transportAmount: dto.transportAmount,
          otherCosts: dto.otherCosts,

          createdById: userId,
          updatedById: null,
        },

        include: {
          truck: true,

          createdBy: {
            select: {
              id: true,
              username: true,
              email: true,
              firstName: true,
              lastName: true,
              role: true,
            },
          },

          updatedBy: {
            select: {
              id: true,
              username: true,
              email: true,
              firstName: true,
              lastName: true,
              role: true,
            },
          },
        },
      });
    } catch (error) {
      console.error("Create trip error:", error);

      throw new BadRequestException("Unable to create trip");
    }
  }

  // ==========================================
  // GET ALL TRIPS
  // ==========================================

  async findAll() {
    return this.prisma.trip.findMany({
      include: {
        truck: true,

        createdBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },

        updatedBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },

      orderBy: {
        tripDate: "desc",
      },
    });
  }

  // ==========================================
  // GET ONE TRIP
  // ==========================================

  async findOne(id: number) {
    const trip = await this.prisma.trip.findUnique({
      where: {
        id,
      },

      include: {
        truck: true,

        createdBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },

        updatedBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },

        sources: {
          include: {
            supplier: true,
          },
        },

        destinations: {
          include: {
            seller: true,
          },
        },

        commissions: {
          include: {
            agent: true,
            associatedParty: true,
          },
        },
      },
    });

    if (!trip) {
      throw new NotFoundException("Trip not found");
    }

    return trip;
  }

  // ==========================================
  // GET MY TRIPS
  // ==========================================

  async findMyTrips(userId: number) {
    return this.prisma.trip.findMany({
      where: {
        createdById: userId,
      },

      include: {
        truck: true,

        createdBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },

        updatedBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },

      orderBy: {
        tripDate: "desc",
      },
    });
  }

  // ==========================================
  // GET TRIPS CREATED BY A USER
  // ==========================================

  async findByUser(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },

      select: {
        id: true,
        username: true,
        firstName: true,
        lastName: true,
      },
    });

    if (!user) {
      throw new NotFoundException("User not found");
    }

    const trips = await this.prisma.trip.findMany({
      where: {
        createdById: userId,
      },

      include: {
        truck: true,

        createdBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },

        updatedBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },

      orderBy: {
        tripDate: "desc",
      },
    });

    return {
      user,
      trips,
    };
  }
}