import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { ValidationPipe } from '@nestjs/common';
import { DatabaseService } from './database/database.service';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  app.enableCors({
    origin: ['http://localhost:5173'], // frontend port (e.g., Vite)
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  });

  // ✅ Register global validation + type transformation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strip extra properties
      transform: true, // auto transform plain objects to DTO instances
      transformOptions: {
        enableImplicitConversion: true, // 🔥 important for query/body param types
      },
    }),
  );

  // ✅ Wait for DB connection
  const dbService = app.get(DatabaseService);
  await dbService.onModuleInit();

  // ✅ Start server
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`🚀 Server running at http://localhost:${port}`);
}

bootstrap();
