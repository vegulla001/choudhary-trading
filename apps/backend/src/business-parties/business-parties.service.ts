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

  async getTrips(id: number) {
    const party =
      await this.prisma.businessParty.findUnique({
        where: {
          id,
        },
        select: {
          id: true,
          name: true,
          type: true,
          phone: true,
          address: true,
        },
      });

    if (!party) {
      throw new NotFoundException(
        "Business party not found",
      );
    }

    // ------------------------------------------
    // SUPPLIER TRANSACTIONS
    // ------------------------------------------

    const sources =
      await this.prisma.tripSource.findMany({
        where: {
          partyId: id,
        },

        include: {
          trip: {
            select: {
              id: true,
              slNo: true,
              tripDate: true,

              truck: {
                select: {
                  id: true,
                  registration: true,
                },
              },

              createdBy: {
                select: {
                  id: true,
                  username: true,
                  firstName: true,
                  lastName: true,
                },
              },
            },
          },

          commissions: {
            include: {
              agent: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
        },

        orderBy: {
          trip: {
            tripDate: "desc",
          },
        },
      });

    // ------------------------------------------
    // SELLER TRANSACTIONS
    // ------------------------------------------

    const destinations =
      await this.prisma.tripDestination.findMany({
        where: {
          partyId: id,
        },

        include: {
          trip: {
            select: {
              id: true,
              slNo: true,
              tripDate: true,

              truck: {
                select: {
                  id: true,
                  registration: true,
                },
              },

              createdBy: {
                select: {
                  id: true,
                  username: true,
                  firstName: true,
                  lastName: true,
                },
              },
            },
          },

          commissions: {
            include: {
              agent: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
        },

        orderBy: {
          trip: {
            tripDate: "desc",
          },
        },
      });

    // ------------------------------------------
    // FORMAT SUPPLIER TRANSACTIONS
    // ------------------------------------------

    const supplierTrips =
      sources.map((source) => ({
        type: "SUPPLIER",

        tripId: source.trip.id,

        slNo: source.trip.slNo,

        tripDate: source.trip.tripDate,

        truck: source.trip.truck,

        createdBy:
          source.trip.createdBy,

        sourceId: source.id,

        label: source.label,

        weight: source.weight
          .toDecimalPlaces(2)
          .toString(),

        rate: source.rate
          .toDecimalPlaces(2)
          .toString(),

        value: source.weight
          .mul(source.rate)
          .toDecimalPlaces(2)
          .toString(),

        commissions:
          source.commissions.map(
            (commission) => ({
              id: commission.id,

              agent: commission.agent,

              amount: commission.amount
                .toDecimalPlaces(2)
                .toString(),
            }),
          ),
      }));

    // ------------------------------------------
    // FORMAT SELLER TRANSACTIONS
    // ------------------------------------------

    const sellerTrips =
      destinations.map((destination) => ({
        type: "SELLER",

        tripId:
          destination.trip.id,

        slNo:
          destination.trip.slNo,

        tripDate:
          destination.trip.tripDate,

        truck:
          destination.trip.truck,

        createdBy:
          destination.trip.createdBy,

        destinationId:
          destination.id,

        label:
          destination.label,

        weight:
          destination.weight
            .toDecimalPlaces(2)
            .toString(),

        rate:
          destination.rate
            .toDecimalPlaces(2)
            .toString(),

        value:
          destination.weight
            .mul(destination.rate)
            .toDecimalPlaces(2)
            .toString(),

        commissions:
          destination.commissions.map(
            (commission) => ({
              id: commission.id,

              agent:
                commission.agent,

              amount:
                commission.amount
                  .toDecimalPlaces(2)
                  .toString(),
            }),
          ),
      }));

    return {
      party,

      supplierTrips,

      sellerTrips,

      totalTransactions:
        supplierTrips.length +
        sellerTrips.length,
    };
  }
}