import { NestFactory } from "@nestjs/core";
import cookieParser from "cookie-parser";

import { AppModule } from "./app.module";
import { ResponseInterceptor } from "./src/common/interceptors/response.interceptor";
import { HttpExceptionFilter } from "./src/common/filters/http-exception.filter";
import {
  DocumentBuilder,
  SwaggerModule,
} from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: "http://localhost:3001",
    credentials: true,
  });

  app.use(cookieParser());

  app.useGlobalInterceptors(
    new ResponseInterceptor(),
  );

  app.useGlobalFilters(
    new HttpExceptionFilter(),
  );

  const config =
  new DocumentBuilder()
    .setTitle("Choudhary Trading API")
    .setDescription(
      "API for trips, suppliers, sellers, agents and commissions",
    )
    .setVersion("1.0")
    .addBearerAuth()
    .build();

    const document =
      SwaggerModule.createDocument(
        app,
        config,
      );

    SwaggerModule.setup(
      "api/docs",
      app,
      document,
    );

  console.log("🚀 NestJS server running on http://localhost:3000");

  await app.listen(3000);
}

bootstrap();