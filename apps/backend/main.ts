import { NestFactory } from "@nestjs/core";
import cookieParser from "cookie-parser";

import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: "http://localhost:3001",
    credentials: true,
  });

  app.use(cookieParser());

  console.log("🚀 NestJS server running on http://localhost:3000");

  await app.listen(3000);
}

bootstrap();