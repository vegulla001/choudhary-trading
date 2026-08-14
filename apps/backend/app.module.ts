import { Module } from '@nestjs/common';
import { PrismaModule } from './src/prisma/prisma.module';
import { TripsModule } from './src/trips/trips.module';
import { AuthModule } from './src/auth/auth.module';
import { UsersModule } from './src/users/users.module';
import { TrucksModule } from './src/trucks/trucks.module';
import { BusinessPartiesModule } from './src/business-parties/business-parties.module';
import { AgentsModule } from './src/agents/agents.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    TrucksModule,
    TripsModule,
    BusinessPartiesModule,
    AgentsModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
