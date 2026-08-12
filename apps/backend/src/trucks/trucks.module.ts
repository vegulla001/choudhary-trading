import { Module } from "@nestjs/common";

import { TrucksController } from "./trucks.controller";
import { TrucksService } from "./trucks.service";

import { PrismaModule } from "../prisma/prisma.module";
import { AuthModule } from "../auth/auth.module";

@Module({
  imports: [
    PrismaModule,
    AuthModule,
  ],

  controllers: [
    TrucksController,
  ],

  providers: [
    TrucksService,
  ],
})
export class TrucksModule {}