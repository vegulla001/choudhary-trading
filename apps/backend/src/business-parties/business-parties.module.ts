import { Module } from "@nestjs/common";

import { BusinessPartiesController } from "./business-parties.controller";
import { BusinessPartiesService } from "./business-parties.service";
import { PrismaModule } from "../prisma/prisma.module";
import { AuthModule } from "../auth/auth.module";

@Module({
  imports: [
    PrismaModule,
    AuthModule,
  ],
  controllers: [BusinessPartiesController],
  providers: [BusinessPartiesService],
})
export class BusinessPartiesModule {}