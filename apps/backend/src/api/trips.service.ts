import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TripsService {
  constructor(private prisma: PrismaService) {}

  async saveComplexTrip(data: any) {
    return this.prisma.$transaction(async (tx) => {
      
      // 1. Look up the most recently created trip record to read its slNo [source: 1]
      const lastTrip = await tx.trip.findFirst({
        orderBy: { slNo: 'desc' },
        select: { slNo: true },
      });

      // 2. Increment the value by 1, or fall back to 1 if the table is completely empty
      const nextSlNo = lastTrip && lastTrip.slNo ? lastTrip.slNo + 1 : 1;

      // 3. Inject the calculated sequence straight into the write execution block
      return tx.trip.create({
        data: {
          slNo: nextSlNo, // Automatically assigned sequential number
          tripDate: new Date(data.tripDate),
          truckNo: data.truckNo,
          transportAmount: data.transportAmount,
          otherCosts: data.otherCosts,
          sources: {
            create: data.sources.map((src: any) => ({
              partyName: src.partyName,
              weight: src.weight,
              rate: src.rate,
              label: src.label,
            })),
          },
          destinations: {
            create: data.destinations.map((dest: any) => ({
              partyName: dest.partyName,
              weight: dest.weight,
              rate: dest.rate,
              label: dest.label,
            })),
          },
          commissions: {
            create: data.commissions.map((comm: any) => ({
              agentName: comm.agentName,
              role: comm.role,
              partyName: comm.partyName,
              amount: comm.amount,
              sourceLeg: comm.sourceLeg,
            })),
          },
        },
      });
    });
  }
}