import { Module } from '@nestjs/common';
import { PrismaModule } from './src/prisma/prisma.module';
import { TripsModule } from './src/trips/trips.module';
import { AuthModule } from './src/auth/auth.module';
import { UsersModule } from './src/users/users.module';
import { TrucksModule } from './src/trucks/trucks.module';

@Module({
  imports: [PrismaModule,AuthModule,UsersModule,TrucksModule,TripsModule], // Hooks up your Postgres layer and trip routes
  controllers: [],
  providers: [],
})
export class AppModule {}
