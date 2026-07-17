import { Module } from '@nestjs/common';
import { PrismaModule } from './src/prisma/prisma.module';

@Module({
  imports: [PrismaModule], // Hooks up your Postgres layer and trip routes
  controllers: [],
  providers: [],
})
export class AppModule {}
