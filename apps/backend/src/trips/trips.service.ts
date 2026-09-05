import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { PrismaService } from "../prisma/prisma.service";
import { CreateTripCommissionDto, CreateTripDestinationDto, CreateTripDto, CreateTripSourceDto, DashboardQueryDto, UpdateTripCommissionDto, UpdateTripDestinationDto, UpdateTripDto, UpdateTripSourceDto } from "./dto/create-trip.dto";
import { TripQueryDto } from "./dto/trip-query.dto";
import { PartyType, Prisma } from "@prisma/client";
import { calculateTripFinancials } from "./utils/financial.utils";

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
      return await this.prisma.$transaction(
        async (tx) => {
          const trip = await tx.trip.create({
            data: {
              tripDate: new Date(dto.tripDate),

              truckId: dto.truckId,

              transportAmount:
                dto.transportAmount,

              otherCosts:
                dto.otherCosts,

              createdById: userId,

              // ------------------------------
              // SOURCES
              // ------------------------------

              sources: {
                create: dto.sources.map(
                  (source) => ({
                    partyId: source.partyId,
                    weight: source.weight,
                    rate: source.rate,
                    label: source.label,
                  }),
                ),
              },

              // ------------------------------
              // DESTINATIONS
              // ------------------------------

              destinations: {
                create: dto.destinations.map(
                  (destination) => ({
                    partyId:
                      destination.partyId,
                    weight:
                      destination.weight,
                    rate:
                      destination.rate,
                    label:
                      destination.label,
                  }),
                ),
              },

              // ------------------------------
              // COMMISSIONS
              // ------------------------------

              commissions: {
                create: dto.commissions.map((commission) => ({
                  amount: commission.amount,
                  role: commission.role,
                  agentId: commission.agentId,
                  partyId: commission.partyId,
                  sourceId: commission.sourceId,
                  destinationId: commission.destinationId,
                })),
              },
            },

            // ------------------------------
            // RETURN DATA
            // ------------------------------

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

              commissions: true,
            },
          });

          return trip;
        },
      );
    } catch (error) {
      console.error(
        "Create trip error:",
        error,
      );

      throw new BadRequestException(
        "Unable to create trip",
      );
    }
  }

  // ==========================================
  // GET TRIPS WITH FILTERING + PAGINATION
  // ==========================================

  async findAll(query: TripQueryDto) {
    const {
      page = 1,
      limit = 20,
      truckId,
      createdById,
      fromDate,
      toDate,
      search,
      sourceId,
      destinationId
    } = query;

    if (fromDate && toDate && fromDate > toDate) {
      throw new BadRequestException(
        "fromDate cannot be later than toDate",
      );
    }

    const where: Prisma.TripWhereInput = {};

    // ------------------------------------------
    // TRUCK FILTER
    // ------------------------------------------

    if (truckId) {
      where.truckId = truckId;
    }

    // ------------------------------------------
    // CREATOR FILTER
    // ------------------------------------------

    if (createdById) {
      where.createdById = createdById;
    }

    // ------------------------------------------
    // SOURCE FILTER
    // ------------------------------------------

    if (sourceId) {
      where.sources = {
        some: {
          partyId: sourceId,
        },
      };
    }

    // ------------------------------------------
    // DESTINATION FILTER
    // ------------------------------------------

    if (destinationId) {
      where.destinations = {
        some: {
          partyId: destinationId,
        },
      };
    }

    // ------------------------------------------
    // DATE FILTER
    // ------------------------------------------

    if (fromDate || toDate) {
      where.tripDate = {};

      if (fromDate) {
        where.tripDate.gte = new Date(
          `${fromDate}T00:00:00.000Z`,
        );
      }

      if (toDate) {
        const endDate = new Date(
          `${toDate}T00:00:00.000Z`,
        );

        endDate.setUTCDate(
          endDate.getUTCDate() + 1,
        );

        where.tripDate.lt = endDate;
      }
    }

    // ------------------------------------------
    // SEARCH
    // ------------------------------------------

    if (search) {
      where.OR = [
        // Truck registration
        {
          truck: {
            registration: {
              contains: search,
              mode: "insensitive",
            },
          },
        },

        // Created by username
        {
          createdBy: {
            username: {
              contains: search,
              mode: "insensitive",
            },
          },
        },

        // Created by first name
        {
          createdBy: {
            firstName: {
              contains: search,
              mode: "insensitive",
            },
          },
        },

        // Created by last name
        {
          createdBy: {
            lastName: {
              contains: search,
              mode: "insensitive",
            },
          },
        },

        // Source
        {
          sources: {
            some: {
              supplier: {
                name: {
                  contains: search,
                  mode: "insensitive",
                },
              },
            },
          },
        },
        // Destination
        {
          destinations: {
            some: {
              seller: {
                name: {
                  contains: search,
                  mode: "insensitive",
                },
              },
            },
          },
        },
      ];
    }

    // ------------------------------------------
    // PAGINATION
    // ------------------------------------------

    const skip = (page - 1) * limit;

    const [trips, total] =
      await this.prisma.$transaction([
        this.prisma.trip.findMany({
          where,

          skip,
          take: limit,

          orderBy: [
            {
              tripDate: "desc",
            },
            {
              id: "desc",
            },
          ],

          include: {
            // ----------------------------------
            // TRUCK
            // ----------------------------------

            truck: true,

            // ----------------------------------
            // CREATED BY
            // ----------------------------------

            createdBy: {
              select: {
                id: true,
                username: true,
                firstName: true,
                lastName: true,
                role: true,
              },
            },

            // ----------------------------------
            // SOURCES
            // ----------------------------------

            sources: {
              include: {
                supplier: true,
                commissions: true,
              },
            },

            // ----------------------------------
            // DESTINATIONS
            // ----------------------------------

            destinations: {
              include: {
                seller: true,
                commissions: true,
              },
            },

            // ----------------------------------
            // COMMISSIONS
            // ----------------------------------

            commissions: true,

            // ----------------------------------
            // COUNTS
            // ----------------------------------

            _count: {
              select: {
                sources: true,
                destinations: true,
                commissions: true,
              },
            },
          },
        }),

        this.prisma.trip.count({
          where,
        }),
      ]);

    // ------------------------------------------
    // PAGINATION RESULT
    // ------------------------------------------

    const totalPages = Math.ceil(
      total / limit,
    );

    return {
      data: trips,

      pagination: {
        page,
        limit,
        total,
        totalPages,

        hasNextPage:
          page < totalPages,

        hasPreviousPage:
          page > 1,
      },
    };
  }

  // ==========================================
  // GET ONE TRIP
  // ==========================================

  async findOne(id: number) {
    const trip =
      await this.prisma.trip.findUnique({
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

              commissions: {
                include: {
                  agent: true,
                },
              },
            },

            orderBy: {
              id: "asc",
            },
          },

          destinations: {
            include: {
              seller: true,

              commissions: {
                include: {
                  agent: true,
                },
              },
            },

            orderBy: {
              id: "asc",
            },
          },

          commissions: {
            include: {
              agent: true,
              associatedParty: true,
            },

            orderBy: {
              id: "asc",
            },
          },
        },
      });

    if (!trip) {
      throw new NotFoundException(
        "Trip not found",
      );
    }

    return trip;
  }

  // ==========================================
  // UPDATE TRIP
  // ==========================================

  async update(
    id: number,
    dto: UpdateTripDto,
    userId: number,
  ) {
    const existingTrip =
      await this.prisma.trip.findUnique({
        where: {
          id,
        },
      });

    if (!existingTrip) {
      throw new NotFoundException(
        "Trip not found",
      );
    }

    // ------------------------------------------
    // VERIFY TRUCK IF CHANGED
    // ------------------------------------------

    if (dto.truckId !== undefined) {
      const truck =
        await this.prisma.truck.findUnique({
          where: {
            id: dto.truckId,
          },
        });

      if (!truck) {
        throw new BadRequestException(
          "Truck not found",
        );
      }
    }

    // ------------------------------------------
    // UPDATE
    // ------------------------------------------

    return this.prisma.trip.update({
      where: {
        id,
      },

      data: {
        ...(dto.tripDate !== undefined && {
          tripDate: dto.tripDate,
        }),

        ...(dto.truckId !== undefined && {
          truckId: dto.truckId,
        }),

        ...(dto.transportAmount !==
          undefined && {
          transportAmount:
            new Prisma.Decimal(
              dto.transportAmount,
            ),
        }),

        ...(dto.otherCosts !==
          undefined && {
          otherCosts:
            new Prisma.Decimal(
              dto.otherCosts,
            ),
        }),

        // IMPORTANT:
        // Comes from authenticated user,
        // NOT from request body.
        updatedById: userId,
      },

      include: {
        truck: true,

        createdBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },

        updatedBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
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

  // ==========================================
  // ADD SUPPLIER / TRIP SOURCE
  // ==========================================

  async addSource(
    tripId: number,
    dto: CreateTripSourceDto,
  ) {
    // 1. Check trip
    const trip = await this.prisma.trip.findUnique({
      where: {
        id: tripId,
      },
    });

    if (!trip) {
      throw new NotFoundException("Trip not found");
    }

    // 2. Check business party
    const party = await this.prisma.businessParty.findUnique({
      where: {
        id: dto.partyId,
      },
      select: {
        id: true,
        name: true,
        type: true,
      },
    });

    if (!party) {
      throw new NotFoundException(
        "Business party not found",
      );
    }

    // 3. Make sure party can act as supplier
    if (
      party.type !== "SUPPLIER" &&
      party.type !== "BOTH"
    ) {
      throw new BadRequestException(
        `${party.name} is not a supplier`,
      );
    }

    // 4. Create TripSource
    return this.prisma.tripSource.create({
      data: {
        tripId,
        partyId: dto.partyId,
        weight: dto.weight,
        rate: dto.rate,
        label: dto.label,
      },

      include: {
        supplier: true,
        trip: {
          select: {
            id: true,
            tripDate: true,
          },
        },
      },
    });
  }

  // ==========================================
  // GET ALL SOURCES FOR TRIP
  // ==========================================

  async findSources(tripId: number) {
    const trip = await this.prisma.trip.findUnique({
      where: {
        id: tripId,
      },
    });

    if (!trip) {
      throw new NotFoundException("Trip not found");
    }

    return this.prisma.tripSource.findMany({
      where: {
        tripId,
      },

      include: {
        supplier: true,
      },

      orderBy: {
        id: "asc",
      },
    });
  }

  // ==========================================
  // GET ONE SOURCE
  // ==========================================

  async findSource(
    tripId: number,
    sourceId: number,
  ) {
    const source =
      await this.prisma.tripSource.findFirst({
        where: {
          id: sourceId,
          tripId,
        },

        include: {
          supplier: true,
        },
      });

    if (!source) {
      throw new NotFoundException(
        "Trip source not found",
      );
    }

    return source;
  }

  // ==========================================
  // UPDATE SOURCE
  // ==========================================

  async updateSource(
    tripId: number,
    sourceId: number,
    dto: UpdateTripSourceDto,
  ) {
    const source =
      await this.prisma.tripSource.findFirst({
        where: {
          id: sourceId,
          tripId,
        },
      });

    if (!source) {
      throw new NotFoundException(
        "Trip source not found",
      );
    }

    // If partyId is being changed,
    // verify the new party exists and is a supplier.
    if (dto.partyId !== undefined) {
      const party =
        await this.prisma.businessParty.findUnique({
          where: {
            id: dto.partyId,
          },
        });

      if (!party) {
        throw new NotFoundException(
          "Business party not found",
        );
      }

      if (
        party.type !== "SUPPLIER" &&
        party.type !== "BOTH"
      ) {
        throw new BadRequestException(
          "This business party is not a supplier",
        );
      }
    }

    return this.prisma.tripSource.update({
      where: {
        id: sourceId,
      },

      data: {
        ...(dto.partyId !== undefined && {
          partyId: dto.partyId,
        }),

        ...(dto.weight !== undefined && {
          weight: dto.weight,
        }),

        ...(dto.rate !== undefined && {
          rate: dto.rate,
        }),

        ...(dto.label !== undefined && {
          label: dto.label,
        }),
      },

      include: {
        supplier: true,
      },
    });
  }

  // ==========================================
  // DELETE SOURCE
  // ==========================================

  async removeSource(
    tripId: number,
    sourceId: number,
  ) {
    const source =
      await this.prisma.tripSource.findFirst({
        where: {
          id: sourceId,
          tripId,
        },
      });

    if (!source) {
      throw new NotFoundException(
        "Trip source not found",
      );
    }

    await this.prisma.tripSource.delete({
      where: {
        id: sourceId,
      },
    });

    return {
      message: "Trip source deleted successfully",
    };
  }

  // ==========================================
  // ADD SELLER TO TRIP
  // ==========================================

  async addDestination(
    tripId: number,
    dto: CreateTripDestinationDto,
  ) {
    const trip = await this.prisma.trip.findUnique({
      where: {
        id: tripId,
      },
      select: {
        id: true,
      },
    });

    if (!trip) {
      throw new NotFoundException("Trip not found");
    }

    const party =
      await this.prisma.businessParty.findUnique({
        where: {
          id: dto.partyId,
        },
        select: {
          id: true,
          name: true,
          type: true,
        },
      });

    if (!party) {
      throw new NotFoundException(
        "Business party not found",
      );
    }

    if (
      party.type !== "SELLER" &&
      party.type !== "BOTH"
    ) {
      throw new BadRequestException(
         `${party.name} is not a seller`,
      );
    }

    return this.prisma.tripDestination.create({
      data: {
        tripId,
        partyId: dto.partyId,
        weight: dto.weight,
        rate: dto.rate,
        label: dto.label,
      },

      include: {
        seller: true,
      },
    });
  }

  // ==========================================
  // GET ALL SELLERS FOR TRIP
  // ==========================================

  async findDestinations(tripId: number) {
    const trip = await this.prisma.trip.findUnique({
      where: {
        id: tripId,
      },
    });

    if (!trip) {
      throw new NotFoundException("Trip not found");
    }

    return this.prisma.tripDestination.findMany({
      where: {
        tripId,
      },

      include: {
        seller: true,
      },

      orderBy: {
        id: "asc",
      },
    });
  }

  // ==========================================
  // GET ONE SELLER
  // ==========================================

  async findDestination(
    tripId: number,
    destinationId: number,
  ) {
    const destination =
      await this.prisma.tripDestination.findFirst({
        where: {
          id: destinationId,
          tripId,
        },

        include: {
          seller: true,
        },
      });

    if (!destination) {
      throw new NotFoundException(
        "Trip destination not found",
      );
    }

    return destination;
  }

  // ==========================================
  // UPDATE SELLER
  // ==========================================

  async updateDestination(
    tripId: number,
    destinationId: number,
    dto: UpdateTripDestinationDto,
  ) {
    const destination =
      await this.prisma.tripDestination.findFirst({
        where: {
          id: destinationId,
          tripId,
        },
      });

    if (!destination) {
      throw new NotFoundException(
        "Trip destination not found",
      );
    }

    if (dto.partyId !== undefined) {
      const party =
        await this.prisma.businessParty.findUnique({
          where: {
            id: dto.partyId,
          },
        });

      if (!party) {
        throw new NotFoundException(
          "Business party not found",
        );
      }

      if (
        party.type !== "SELLER" &&
        party.type !== "BOTH"
      ) {
        throw new BadRequestException(
          "This business party is not a seller",
        );
      }
    }

    return this.prisma.tripDestination.update({
      where: {
        id: destinationId,
      },

      data: {
        ...(dto.partyId !== undefined && {
          partyId: dto.partyId,
        }),

        ...(dto.weight !== undefined && {
          weight: dto.weight,
        }),

        ...(dto.rate !== undefined && {
          rate: dto.rate,
        }),

        ...(dto.label !== undefined && {
          label: dto.label,
        }),
      },

      include: {
        seller: true,
      },
    });
  }
  // ==========================================
  // DELETE SELLER FROM TRIP
  // ==========================================

  async removeDestination(
    tripId: number,
    destinationId: number,
  ) {
    const destination =
      await this.prisma.tripDestination.findFirst({
        where: {
          id: destinationId,
          tripId,
        },
      });

    if (!destination) {
      throw new NotFoundException(
        "Trip destination not found",
      );
    }

    await this.prisma.tripDestination.delete({
      where: {
        id: destinationId,
      },
    });

    return {
      message:
        "Trip destination deleted successfully",
    };
  }

  // ==========================================
  // ADD COMMISION FOR TRIP
  // ==========================================

  async addCommission(
    tripId: number,
    dto: CreateTripCommissionDto,
  ) {
    const trip =
      await this.prisma.trip.findUnique({
        where: {
          id: tripId,
        },
        select: { id: true },
      });

    if (!trip) {
      throw new NotFoundException(
        "Trip not found",
      );
    }

    const duplicateCommission =
      await this.prisma.tripCommission.findFirst({
        where: {
          tripId,
          agentId: dto.agentId,
          partyId: dto.partyId,
          role: dto.role,

          ...(dto.sourceId
            ? { sourceId: dto.sourceId }
            : { destinationId: dto.destinationId }),
        },
      });

    if (duplicateCommission) {
      throw new ConflictException(
        "This commission already exists for this trip",
      );
    }

    // ------------------------------------------
    // CHECK AGENT
    // ------------------------------------------

    const agent =
      await this.prisma.agent.findUnique({
        where: {
          id: dto.agentId,
        },
        select: {
          id: true,
          name: true,
        },
      });

    if (!agent) {
      throw new NotFoundException(
        "Agent not found",
      );
    }

    // ------------------------------------------
    // CHECK BUSINESS PARTY
    // ------------------------------------------

    const party =
      await this.prisma.businessParty.findUnique({
        where: {
          id: dto.partyId,
        },
        select: {
          id: true,
          name: true,
        },
      });

    if (!party) {
      throw new NotFoundException(
        "Business party not found",
      );
    }

    // ------------------------------------------
    // SUPPLIER COMMISSION
    // ------------------------------------------

    if (
      dto.role === "SUPPLIER_AGENT"
    ) {

      if (!dto.sourceId) {
        throw new BadRequestException(
          "sourceId is required for supplier commission",
        );
      }

      if (dto.destinationId) {
        throw new BadRequestException(
          "destinationId cannot be used for supplier commission",
        );
      }

      const source =
      await this.prisma.tripSource.findUnique({
        where: {
          id: dto.sourceId,
        },
        select: {
          id: true,
          tripId: true,
          partyId: true,
        },
      });

      if (!source) {
        throw new NotFoundException(
          "Trip source not found for this trip",
        );
      }

      if (source.partyId !== dto.partyId) {
        throw new BadRequestException(
          "Commission party does not match the trip source",
        );
      }
    }

    // ------------------------------------------
    // SELLER COMMISSION
    // ------------------------------------------

    if (
      dto.role === "SELLER_AGENT"
    ) {
      if (!dto.destinationId) {
        throw new BadRequestException(
          "destinationId is required for seller commission",
        );
      }

      if (dto.sourceId) {
        throw new BadRequestException(
          "sourceId cannot be used for seller commission",
        );
      }

      const destination =
        await this.prisma.tripDestination.findFirst({
          where: {
            id: dto.destinationId!,
            tripId,
          },
          select: {
            id: true,
            tripId: true,
            partyId: true,
          },
        });

      if (!destination) {
        throw new NotFoundException(
          "Trip destination not found for this trip",
        );
      }

      if (
        destination.partyId !==
        dto.partyId
      ) {
        throw new BadRequestException(
          "Commission party does not match the trip destination",
        );
      }
    }

    // ------------------------------------------
    // CREATE COMMISSION
    // ------------------------------------------

    return this.prisma.tripCommission.create({
      data: {
        tripId,
        agentId: dto.agentId,
        role: dto.role,
        partyId: dto.partyId,
        amount: dto.amount,
        sourceId:dto.sourceId ?? null,
        destinationId:dto.destinationId ?? null,
      },

      include: {
        agent: true,
        associatedParty: true,
        source: true,
        destination: true,
      },
    });
  }

  // ==========================================
  // GET ALL COMISSIONS FROM TRIP
  // ==========================================

  async findCommissions(tripId: number) {
    const trip = await this.prisma.trip.findUnique({
      where: {
        id: tripId,
      },
    });

    if (!trip) {
      throw new NotFoundException("Trip not found");
    }

    return this.prisma.tripCommission.findMany({
      where: {
        tripId,
      },

      include: {
        agent: true,
        associatedParty: true,
      },

      orderBy: {
        id: "asc",
      },
    });
  }

  async findCommission(
    tripId: number,
    commissionId: number,
  ) {
    const commission =
      await this.prisma.tripCommission.findFirst({
        where: {
          id: commissionId,
          tripId,
        },

        include: {
          agent: true,
          associatedParty: true,
        },
      });

    if (!commission) {
      throw new NotFoundException(
        "Trip commission not found",
      );
    }

    return commission;
  }

  // ==========================================
  // UPDATE TRIP COMMISSION
  // ==========================================

  async updateCommission(
    tripId: number,
    commissionId: number,
    dto: UpdateTripCommissionDto,
  ) {
    const commission =
      await this.prisma.tripCommission.findFirst({
        where: {
          id: commissionId,
          tripId,
        },
      });

    if (!commission) {
      throw new NotFoundException(
        "Commission not found for this trip",
      );
    }

    const agentId =
      dto.agentId ?? commission.agentId;

    const role =
      dto.role ?? commission.role;

    const partyId =
      dto.partyId ?? commission.partyId;

    const sourceId =
      dto.sourceId !== undefined
        ? dto.sourceId
        : commission.sourceId;

    const destinationId =
      dto.destinationId !== undefined
        ? dto.destinationId
        : commission.destinationId;

    // ------------------------------------------
    // CHECK AGENT
    // ------------------------------------------

    const agent =
      await this.prisma.agent.findUnique({
        where: {
          id: agentId,
        },
      });

    if (!agent) {
      throw new NotFoundException(
        "Agent not found",
      );
    }

    // ------------------------------------------
    // CHECK BUSINESS PARTY
    // ------------------------------------------

    const party =
      await this.prisma.businessParty.findUnique({
        where: {
          id: partyId,
        },
      });

    if (!party) {
      throw new NotFoundException(
        "Business party not found",
      );
    }

    // ------------------------------------------
    // SUPPLIER COMMISSION
    // ------------------------------------------

    if (role === "SUPPLIER_AGENT") {
      if (!sourceId) {
        throw new BadRequestException(
          "sourceId is required for supplier commission",
        );
      }

      if (destinationId) {
        throw new BadRequestException(
          "destinationId cannot be used for supplier commission",
        );
      }

      const source =
        await this.prisma.tripSource.findFirst({
          where: {
            id: sourceId,
            tripId,
          },
        });

      if (!source) {
        throw new NotFoundException(
          "Trip source not found for this trip",
        );
      }

      if (source.partyId !== partyId) {
        throw new BadRequestException(
          "Commission party does not match the trip source",
        );
      }
    }

    // ------------------------------------------
    // SELLER COMMISSION
    // ------------------------------------------

    if (role === "SELLER_AGENT") {
      if (!destinationId) {
        throw new BadRequestException(
          "destinationId is required for seller commission",
        );
      }

      if (sourceId) {
        throw new BadRequestException(
          "sourceId cannot be used for seller commission",
        );
      }

      const destination =
        await this.prisma.tripDestination.findFirst({
          where: {
            id: destinationId,
            tripId,
          },
        });

      if (!destination) {
        throw new NotFoundException(
          "Trip destination not found for this trip",
        );
      }

      if (
        destination.partyId !== partyId
      ) {
        throw new BadRequestException(
          "Commission party does not match the trip destination",
        );
      }
    }

    // ------------------------------------------
    // UPDATE
    // ------------------------------------------

    return this.prisma.tripCommission.update({
      where: {
        id: commissionId,
      },

      data: {
        agentId,
        role,
        partyId,

        ...(dto.amount !== undefined && {
          amount: dto.amount,
        }),

        sourceId:
          role === "SUPPLIER_AGENT"
            ? sourceId
            : null,

        destinationId:
          role === "SELLER_AGENT"
            ? destinationId
            : null,
      },

      include: {
        agent: true,
        associatedParty: true,
        source: true,
        destination: true,
      },
    });
  }

  // ==========================================
  // REMOVE COMMISSION
  // ==========================================

  async removeCommission(
    tripId: number,
    commissionId: number,
  ) {
    const commission =
      await this.prisma.tripCommission.findFirst({
        where: {
          id: commissionId,
          tripId,
        },
      });

    if (!commission) {
      throw new NotFoundException(
        "Trip commission not found",
      );
    }

    await this.prisma.tripCommission.delete({
      where: {
        id: commissionId,
      },
    });

    return {
      message:
        "Trip commission deleted successfully",
    };
  }

  // ==========================================
  // GET TRIP FINANCIAL SUMMARY
  // ==========================================

  async getTripSummary(tripId: number) {
    const trip = await this.prisma.trip.findUnique({
      where: {
        id: tripId,
      },

      include: {
        truck: true,
        createdBy: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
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

    // ------------------------------------------
    // SUPPLIER TOTAL
    // ------------------------------------------

    const totalSupplierValue =
      trip.sources.reduce(
        (total, source) =>
          total +
          Number(source.weight) *
            Number(source.rate),
        0,
      );

    // ------------------------------------------
    // SELLER TOTAL
    // ------------------------------------------

    const totalSellerValue =
      trip.destinations.reduce(
        (total, destination) =>
          total +
          Number(destination.weight) *
            Number(destination.rate),
        0,
      );

    // ------------------------------------------
    // COMMISSION TOTAL
    // ------------------------------------------

    const totalCommission =
      trip.commissions.reduce(
        (total, commission) =>
          total + Number(commission.amount),
        0,
      );

    // ------------------------------------------
    // COSTS
    // ------------------------------------------

    const transportAmount =
      Number(trip.transportAmount);

    const otherCosts =
      Number(trip.otherCosts);

    // ------------------------------------------
    // TOTAL COST
    // ------------------------------------------

    const totalCosts =
      totalSupplierValue +
      transportAmount +
      otherCosts +
      totalCommission;

    // ------------------------------------------
    // GROSS PROFIT
    // ------------------------------------------

    const profit =
      totalSellerValue - totalCosts;

    return {
      tripId: trip.id,

      tripDate: trip.tripDate,

      truck: trip.truck,

      createdBy: trip.createdBy,

      totals: {
        supplierValue: totalSupplierValue,
        sellerValue: totalSellerValue,
        transportAmount,
        otherCosts,
        commission: totalCommission,
        totalCosts,
        profit,
      },

      sources: trip.sources,

      destinations: trip.destinations,

      commissions: trip.commissions,
    };
  }

  // ==========================================
  // TRIP FINANCIAL SUMMARY
  // ==========================================

  async getFinancialSummary(id: number) {
    const trip = await this.prisma.trip.findUnique({
      where: {
        id,
      },

      include: {
        sources: true,
        destinations: true,
        commissions: true,
      },
    });

    if (!trip) {
      throw new NotFoundException("Trip not found");
    }

    const financials = calculateTripFinancials(trip);

    return {
      tripId: trip.id,

      revenue: {
        sellerSales:
          financials.sellerSales.toString(),
      },

      expenses: {
        supplierPurchases:
          financials.supplierPurchases.toString(),

        transport:
          financials.transport.toString(),

        otherCosts:
          financials.otherCosts.toString(),

        commissions:
          financials.commissions.toString(),

        total:
          financials.totalExpenses.toString(),
      },

      profit: {
        gross:
          financials.grossProfit.toString(),

        marginPercent:
          financials.profitMargin.toString(),
      },
    };
  }

  // ==========================================
  // DASHBOARD SUMMARY
  // ==========================================

  async getDashboardSummary(
    query: DashboardQueryDto,
  ) {
    const {
      fromDate,
      toDate,
      truckId,
      createdById,
    } = query;

    if (
      fromDate &&
      toDate &&
      fromDate > toDate
    ) {
      throw new BadRequestException(
        "fromDate cannot be later than toDate",
      );
    }

    const where: Prisma.TripWhereInput = {};

    // ------------------------------------------
    // TRUCK
    // ------------------------------------------

    if (truckId) {
      where.truckId = truckId;
    }

    // ------------------------------------------
    // CREATED BY
    // ------------------------------------------

    if (createdById) {
      where.createdById = createdById;
    }

    // ------------------------------------------
    // DATE RANGE
    // ------------------------------------------

    if (fromDate || toDate) {
      where.tripDate = {};

      if (fromDate) {
        where.tripDate.gte =
          new Date(`${fromDate}T00:00:00.000Z`);
      }

      if (toDate) {
        const endDate = new Date(
          `${toDate}T00:00:00.000Z`,
        );

        endDate.setUTCDate(
          endDate.getUTCDate() + 1,
        );

        where.tripDate.lt = endDate;
      }
    }

    // ------------------------------------------
    // GET TRIPS
    // ------------------------------------------

    const trips =
      await this.prisma.trip.findMany({
        where,

        select: {
          id: true,
          transportAmount: true,
          otherCosts: true,

          sources: {
            select: {
              weight: true,
              rate: true,
            },
          },

          destinations: {
            select: {
              weight: true,
              rate: true,
            },
          },

          commissions: {
            select: {
              amount: true,
            },
          },
        },
      });

    // ------------------------------------------
    // CALCULATE TOTALS
    // ------------------------------------------

    let supplierPurchases = new Prisma.Decimal(0);

    let sellerSales = new Prisma.Decimal(0);

    let transport = new Prisma.Decimal(0);

    let otherCosts = new Prisma.Decimal(0);

    let commissions = new Prisma.Decimal(0);

    for (const trip of trips) {
     transport =
        transport.add(
          trip.transportAmount,
        );

      otherCosts =
        otherCosts.add(
          trip.otherCosts,
        );

      for (const source of trip.sources) {
        supplierPurchases =
          supplierPurchases.add(
            source.weight.mul(source.rate),
          );
      }

      for (const destination of trip.destinations) {
        sellerSales =
          sellerSales.add(
            destination.weight.mul(
              destination.rate,
            ),
          );
      }

      for (const commission of trip.commissions) {
        commissions =
          commissions.add(
            commission.amount,
          );
      }
    }

    // ------------------------------------------
    // TOTAL EXPENSES
    // ------------------------------------------

    const totalExpenses = 
    supplierPurchases
    .add(transport)
    .add(otherCosts)
    .add(commissions);

    // ------------------------------------------
    // PROFIT
    // ------------------------------------------

    const grossProfit = sellerSales.sub(totalExpenses);

    // ------------------------------------------
    // MARGIN
    // ------------------------------------------

    const profitMargin =
      sellerSales.gt(0)
    ? grossProfit
        .div(sellerSales)
        .mul(100)
    : new Prisma.Decimal(0);

    return {
      filters: {
        fromDate: fromDate ?? null,
        toDate: toDate ?? null,
        truckId: truckId ?? null,
        createdById: createdById ?? null,
      },

      trips: {
        count: trips.length,
      },

      revenue: {
        sellerSales:
          sellerSales
            .toDecimalPlaces(2)
            .toString(),
      },

      expenses: {
        supplierPurchases:
          supplierPurchases
            .toDecimalPlaces(2)
            .toString(),

        transport:
          transport
            .toDecimalPlaces(2)
            .toString(),

        otherCosts:
          otherCosts
            .toDecimalPlaces(2)
            .toString(),

        commissions:
          commissions
            .toDecimalPlaces(2)
            .toString(),

        total:
          totalExpenses
            .toDecimalPlaces(2)
            .toString(),
      },

      profit: {
        gross:
          grossProfit
            .toDecimalPlaces(2)
            .toString(),

        marginPercent:
          profitMargin
            .toDecimalPlaces(2)
            .toString(),
      },
    };
  }

  // ==========================================
  // DAILY DASHBOARD
  // ==========================================

  async getDailyDashboard(
    query: DashboardQueryDto,
  ) {
    const {
      fromDate,
      toDate,
      truckId,
      createdById,
    } = query;

    if (
      fromDate &&
      toDate &&
      fromDate > toDate
    ) {
      throw new BadRequestException(
        "fromDate cannot be later than toDate",
      );
    }

    const where: Prisma.TripWhereInput = {};

    // ------------------------------------------
    // TRUCK FILTER
    // ------------------------------------------

    if (truckId) {
      where.truckId = truckId;
    }

    // ------------------------------------------
    // USER FILTER
    // ------------------------------------------

    if (createdById) {
      where.createdById = createdById;
    }

    // ------------------------------------------
    // DATE FILTER
    // ------------------------------------------

    if (fromDate || toDate) {
      where.tripDate = {};

      if (fromDate) {
        where.tripDate.gte =
          new Date(`${fromDate}T00:00:00.000Z`);
      }

      if (toDate) {
        const endDate = new Date(
          `${toDate}T00:00:00.000Z`,
        );

        endDate.setUTCDate(
          endDate.getUTCDate() + 1,
        );

        where.tripDate.lt = endDate;
      }
    }

    // ------------------------------------------
    // LOAD TRIPS
    // ------------------------------------------

    const trips =
      await this.prisma.trip.findMany({
        where,

        select: {
          id: true,
          tripDate: true,
          transportAmount: true,
          otherCosts: true,

          sources: {
            select: {
              weight: true,
              rate: true,
            },
          },

          destinations: {
            select: {
              weight: true,
              rate: true,
            },
          },

          commissions: {
            select: {
              amount: true,
            },
          },
        },

        orderBy: {
          tripDate: "asc",
        },
      });

    // ------------------------------------------
    // GROUP BY DATE
    // ------------------------------------------

    const daily = new Map<
      string,
      {
        trips: number;
        supplierPurchases: number;
        sellerSales: number;
        transport: number;
        otherCosts: number;
        commissions: number;
      }
    >();

    for (const trip of trips) {
      const date = trip.tripDate
        .toISOString()
        .slice(0, 10);

      if (!daily.has(date)) {
        daily.set(date, {
          trips: 0,
          supplierPurchases: 0,
          sellerSales: 0,
          transport: 0,
          otherCosts: 0,
          commissions: 0,
        });
      }

      const day = daily.get(date)!;

      day.trips += 1;

      day.transport += Number(
        trip.transportAmount,
      );

      day.otherCosts += Number(
        trip.otherCosts,
      );

      for (const source of trip.sources) {
        day.supplierPurchases +=
          Number(source.weight) *
          Number(source.rate);
      }

      for (
        const destination of trip.destinations
      ) {
        day.sellerSales +=
          Number(destination.weight) *
          Number(destination.rate);
      }

      for (
        const commission of trip.commissions
      ) {
        day.commissions += Number(
          commission.amount,
        );
      }
    }

    // ------------------------------------------
    // FORMAT RESULT
    // ------------------------------------------

    return Array.from(
      daily.entries(),
    ).map(([date, day]) => {
      const totalExpenses =
        day.supplierPurchases +
        day.transport +
        day.otherCosts +
        day.commissions;

      const grossProfit =
        day.sellerSales -
        totalExpenses;

      const margin =
        day.sellerSales > 0
          ? (grossProfit /
              day.sellerSales) *
            100
          : 0;

      return {
        date,

        trips: day.trips,

        revenue: {
          sellerSales: Number(
            day.sellerSales.toFixed(2),
          ),
        },

        expenses: {
          supplierPurchases: Number(
            day.supplierPurchases.toFixed(2),
          ),

          transport: Number(
            day.transport.toFixed(2),
          ),

          otherCosts: Number(
            day.otherCosts.toFixed(2),
          ),

          commissions: Number(
            day.commissions.toFixed(2),
          ),

          total: Number(
            totalExpenses.toFixed(2),
          ),
        },

        profit: {
          gross: Number(
            grossProfit.toFixed(2),
          ),

          marginPercent: Number(
            margin.toFixed(2),
          ),
        },
      };
    });
  }

  // ==========================================
  // DASHBOARD - BY USER
  // ==========================================

  async getDashboardByUser(
    query: DashboardQueryDto,
  ) {
    const {
      fromDate,
      toDate,
    } = query;

    if (
      fromDate &&
      toDate &&
      fromDate > toDate
    ) {
      throw new BadRequestException(
        "fromDate cannot be later than toDate",
      );
    }

    const where: Prisma.TripWhereInput = {};

    // ------------------------------------------
    // DATE FILTER
    // ------------------------------------------

    if (fromDate || toDate) {
      where.tripDate = {};

      if (fromDate) {
        where.tripDate.gte =
          new Date(`${fromDate}T00:00:00.000Z`);
      }

      if (toDate) {
        const endDate = new Date(
          `${toDate}T00:00:00.000Z`,
        );

        endDate.setUTCDate(
          endDate.getUTCDate() + 1,
        );

        where.tripDate.lt = endDate;
      }
    }

    // ------------------------------------------
    // LOAD TRIPS
    // ------------------------------------------

    const trips =
      await this.prisma.trip.findMany({
        where,

        select: {
          id: true,
          createdById: true,

          createdBy: {
            select: {
              id: true,
              username: true,
              firstName: true,
              lastName: true,
              role: true,
            },
          },

          transportAmount: true,
          otherCosts: true,

          sources: {
            select: {
              weight: true,
              rate: true,
            },
          },

          destinations: {
            select: {
              weight: true,
              rate: true,
            },
          },

          commissions: {
            select: {
              amount: true,
            },
          },
        },
      });

    // ------------------------------------------
    // GROUP BY USER
    // ------------------------------------------

    const users = new Map<
      number,
      {
        user: {
          id: number;
          username: string;
          firstName: string;
          lastName: string | null;
          role: string;
        };

        trips: number;

        supplierPurchases: Prisma.Decimal;
        sellerSales: Prisma.Decimal;
        transport: Prisma.Decimal;
        otherCosts: Prisma.Decimal;
        commissions: Prisma.Decimal;
      }
    >();

    for (const trip of trips) {
      if (!users.has(trip.createdById)) {
        users.set(trip.createdById, {
          user: {
            id: trip.createdBy.id,
            username:
              trip.createdBy.username,
            firstName:
              trip.createdBy.firstName,
            lastName:
              trip.createdBy.lastName,
            role: trip.createdBy.role,
          },

          trips: 0,

          supplierPurchases:
            new Prisma.Decimal(0),

          sellerSales:
            new Prisma.Decimal(0),

          transport:
            new Prisma.Decimal(0),

          otherCosts:
            new Prisma.Decimal(0),

          commissions:
            new Prisma.Decimal(0),
        });
      }

      const user =
        users.get(trip.createdById)!;

      user.trips += 1;

      user.transport =
        user.transport.add(
          trip.transportAmount,
        );

      user.otherCosts =
        user.otherCosts.add(
          trip.otherCosts,
        );

      for (const source of trip.sources) {
        user.supplierPurchases =
          user.supplierPurchases.add(
            source.weight.mul(source.rate),
          );
      }

      for (
        const destination of trip.destinations
      ) {
        user.sellerSales =
          user.sellerSales.add(
            destination.weight.mul(
              destination.rate,
            ),
          );
      }

      for (
        const commission of trip.commissions
      ) {
        user.commissions =
          user.commissions.add(
            commission.amount,
          );
      }
    }

    // ------------------------------------------
    // FORMAT RESPONSE
    // ------------------------------------------

    return Array.from(
      users.values(),
    ).map((user) => {
      const totalExpenses =
        user.supplierPurchases
          .add(user.transport)
          .add(user.otherCosts)
          .add(user.commissions);

      const grossProfit =
        user.sellerSales.sub(
          totalExpenses,
        );

      const margin =
        user.sellerSales.gt(0)
          ? grossProfit
              .div(user.sellerSales)
              .mul(100)
          : new Prisma.Decimal(0);

      return {
        user: user.user,

        trips: user.trips,

        revenue: {
          sellerSales:
            user.sellerSales
              .toDecimalPlaces(2)
              .toString(),
        },

        expenses: {
          supplierPurchases:
            user.supplierPurchases
              .toDecimalPlaces(2)
              .toString(),

          transport:
            user.transport
              .toDecimalPlaces(2)
              .toString(),

          otherCosts:
            user.otherCosts
              .toDecimalPlaces(2)
              .toString(),

          commissions:
            user.commissions
              .toDecimalPlaces(2)
              .toString(),

          total:
            totalExpenses
              .toDecimalPlaces(2)
              .toString(),
        },

        profit: {
          gross:
            grossProfit
              .toDecimalPlaces(2)
              .toString(),

          marginPercent:
            margin
              .toDecimalPlaces(2)
              .toString(),
        },
      };
    });
  }

  // ==========================================
  // DASHBOARD - BY PARTY
  // ==========================================

  async getDashboardByParty(
    query: DashboardQueryDto,
  ) {
    const {
      fromDate,
      toDate,
      createdById,
      type,
    } = query;

    if (!type) {
      throw new BadRequestException(
        'type must be either "SUPPLIER" or "SELLER"',
      );
    }

    if (
      fromDate &&
      toDate &&
      fromDate > toDate
    ) {
      throw new BadRequestException(
        "fromDate cannot be later than toDate",
      );
    }

    const tripWhere: Prisma.TripWhereInput = {};

    if (createdById) {
      tripWhere.createdById = createdById;
    }

    if (fromDate || toDate) {
      tripWhere.tripDate = {};

      if (fromDate) {
        tripWhere.tripDate.gte = new Date(
          `${fromDate}T00:00:00.000Z`,
        );
      }

      if (toDate) {
        const endDate = new Date(
          `${toDate}T00:00:00.000Z`,
        );

        endDate.setUTCDate(
          endDate.getUTCDate() + 1,
        );

        tripWhere.tripDate.lt = endDate;
      }
    }

    // ==========================================
    // SUPPLIER REPORT
    // ==========================================

    if (type === "SUPPLIER") {
      const rows =
        await this.prisma.tripSource.findMany({
          where: {
            trip: tripWhere,
          },

          select: {
            id: true,
            tripId: true,
            partyId: true,

            supplier: {
              select: {
                id: true,
                name: true,
                phone: true,
                address: true,
                type: true,
              },
            },

            weight: true,
            rate: true,

            commissions: {
              select: {
                id: true,
                amount: true,

                agent: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        });

      const parties = new Map<
        number,
        {
          party: {
            id: number;
            name: string;
            phone: string | null;
            address: string | null;
            type: PartyType;
          };

          trips: Set<number>;

          weight: Prisma.Decimal;

          purchaseValue: Prisma.Decimal;

          commissions: Prisma.Decimal;

          agents: Map<
            number,
            {
              agentId: number;
              agentName: string;
              amount: Prisma.Decimal;
            }
          >;
        }
      >();

      for (const row of rows) {
        if (!parties.has(row.partyId)) {
          parties.set(row.partyId, {
            party: row.supplier,

            trips: new Set<number>(),

            weight: new Prisma.Decimal(0),

            purchaseValue:
              new Prisma.Decimal(0),

            commissions:
              new Prisma.Decimal(0),

            agents: new Map(),
          });
        }

        const party =
          parties.get(row.partyId)!;

        party.trips.add(row.tripId);

        party.weight =
          party.weight.add(row.weight);

        party.purchaseValue =
          party.purchaseValue.add(
            row.weight.mul(row.rate),
          );

        // --------------------------------------
        // COMMISSIONS
        // --------------------------------------

        for (
          const commission of row.commissions
        ) {
          party.commissions =
            party.commissions.add(
              commission.amount,
            );

          const existing =
            party.agents.get(
              commission.agent.id,
            );

          if (existing) {
            existing.amount =
              existing.amount.add(
                commission.amount,
              );
          } else {
            party.agents.set(
              commission.agent.id,
              {
                agentId:
                  commission.agent.id,

                agentName:
                  commission.agent.name,

                amount:
                  new Prisma.Decimal(
                    commission.amount,
                  ),
              },
            );
          }
        }
      }

      return Array.from(
        parties.values(),
      ).map((party) => {
        const averageRate =
          party.weight.gt(0)
            ? party.purchaseValue.div(
                party.weight,
              )
            : new Prisma.Decimal(0);

        return {
          party: party.party,

          trips: party.trips.size,

          weight: party.weight
            .toDecimalPlaces(2)
            .toString(),

          purchaseValue:
            party.purchaseValue
              .toDecimalPlaces(2)
              .toString(),

          averageRate:
            averageRate
              .toDecimalPlaces(2)
              .toString(),

          commission:
            party.commissions
              .toDecimalPlaces(2)
              .toString(),

          agents: Array.from(
            party.agents.values(),
          ).map((agent) => ({
            agentId: agent.agentId,

            agentName:
              agent.agentName,

            amount:
              agent.amount
                .toDecimalPlaces(2)
                .toString(),
          })),
        };
      });
    }

    // ==========================================
    // SELLER REPORT
    // ==========================================

    if (type === "SELLER") {
      const rows =
        await this.prisma.tripDestination.findMany({
          where: {
            trip: tripWhere,
          },

          select: {
            id: true,
            tripId: true,
            partyId: true,

            seller: {
              select: {
                id: true,
                name: true,
                phone: true,
                address: true,
                type: true,
              },
            },

            weight: true,
            rate: true,

            commissions: {
              select: {
                id: true,
                amount: true,

                agent: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        });

      const parties = new Map<
        number,
        {
          party: {
            id: number;
            name: string;
            phone: string | null;
            address: string | null;
            type: PartyType;
          };

          trips: Set<number>;

          weight: Prisma.Decimal;

          salesValue: Prisma.Decimal;

          commissions: Prisma.Decimal;

          agents: Map<
            number,
            {
              agentId: number;
              agentName: string;
              amount: Prisma.Decimal;
            }
          >;
        }
      >();

      for (const row of rows) {
        if (!parties.has(row.partyId)) {
          parties.set(row.partyId, {
            party: row.seller,

            trips: new Set<number>(),

            weight: new Prisma.Decimal(0),

            salesValue:
              new Prisma.Decimal(0),

            commissions:
              new Prisma.Decimal(0),

            agents: new Map(),
          });
        }

        const party =
          parties.get(row.partyId)!;

        party.trips.add(row.tripId);

        party.weight =
          party.weight.add(row.weight);

        party.salesValue =
          party.salesValue.add(
            row.weight.mul(row.rate),
          );

        // --------------------------------------
        // COMMISSIONS
        // --------------------------------------

        for (
          const commission of row.commissions
        ) {
          party.commissions =
            party.commissions.add(
              commission.amount,
            );

          const existing =
            party.agents.get(
              commission.agent.id,
            );

          if (existing) {
            existing.amount =
              existing.amount.add(
                commission.amount,
              );
          } else {
            party.agents.set(
              commission.agent.id,
              {
                agentId:
                  commission.agent.id,

                agentName:
                  commission.agent.name,

                amount:
                  new Prisma.Decimal(
                    commission.amount,
                  ),
              },
            );
          }
        }
      }

      return Array.from(
        parties.values(),
      ).map((party) => {
        const averageRate =
          party.weight.gt(0)
            ? party.salesValue.div(
                party.weight,
              )
            : new Prisma.Decimal(0);

        return {
          party: party.party,

          trips: party.trips.size,

          weight: party.weight
            .toDecimalPlaces(2)
            .toString(),

          salesValue:
            party.salesValue
              .toDecimalPlaces(2)
              .toString(),

          averageRate:
            averageRate
              .toDecimalPlaces(2)
              .toString(),

          commission:
            party.commissions
              .toDecimalPlaces(2)
              .toString(),

          agents: Array.from(
            party.agents.values(),
          ).map((agent) => ({
            agentId: agent.agentId,

            agentName:
              agent.agentName,

            amount:
              agent.amount
                .toDecimalPlaces(2)
                .toString(),
          })),
        };
      });
    }

    throw new BadRequestException(
      "Invalid party type",
    );
  }

  async remove(id: number) {
    const trip =
      await this.prisma.trip.findUnique({
        where: {
          id,
        },
        select: {
          id: true,
        },
      });

    if (!trip) {
      throw new NotFoundException(
        "Trip not found",
      );
    }

    await this.prisma.trip.delete({
      where: {
        id,
      },
    });

    return {
      message: "Trip deleted successfully",
      id,
    };
  }
}