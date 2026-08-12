import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { TripsService } from './trips.service';

@Controller('trips')
export class TripsController {
  constructor(private readonly tripsService: TripsService) {}

  @Post()
  async createTrip(@Body() tripDto: any) {
    return this.tripsService.saveComplexTrip(tripDto);
  }

  @Get(':id')
  async getTripMetrics(@Param('id') id: string) {
    return this.tripsService.getTripWithMetrics(Number(id));
  }
}
