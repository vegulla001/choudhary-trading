import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // 1. Initialise the Nest application engine using your root AppModule [source: 1.2.1, 1.2.4]
  const app = await NestFactory.create(AppModule);

  // 2. Enable Cross-Origin Resource Sharing (CORS) [source: 1.2.3, 1.2.4]
  // This allows your React Native frontend or Postman to communicate with the backend
  app.enableCors();

  // 3. Bind the application instance to your local runtime port [source: 1.2.1, 1.2.2]
  console.log('NestJS engine boot sequence initializing over port 3000...');
  await app.listen(3000);
}

bootstrap();