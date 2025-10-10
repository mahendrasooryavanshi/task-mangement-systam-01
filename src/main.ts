import * as dotenv from 'dotenv';
dotenv.config();
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { config } from 'dotenv';
import { ValidationPipe } from '@nestjs/common';
import { LoggingInterceptor } from './interceptors/logging.interceptor';
import { HttpExceptionFilter } from './filters/http_exception.filter';
import { SeedersService } from './database/seeders/seeders.service';
const PORT = process.env.PORT || 3001;


async function bootstrap() {

  config();

  const app = await NestFactory.create(AppModule);

  app.useGlobalInterceptors(new LoggingInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());


  // Enable global validation using class-validator
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Strips unallowed properties
    // forbidNonWhitelisted: true, // Throws an error if an unknown property is sent
    transform: true, // Automatically transforms request payloads to DTOs
    errorHttpStatusCode: 400,
  }));

  // Enable CORS
  app.enableCors({
    origin: '*',           // allow any domain
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: '*',   // allow any header
    credentials: false,    // leave true only if you need cookies/Authorization headers
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('My API')
    .setDescription('API documentation for my NestJS app')
    .setVersion('1.0')
    .addBearerAuth({
      description: `Please enter auth header`,
      name: "Authorization",
      scheme: "Bearer",
      type: "http",
      in: "Header",
    }, 'access-token') // Enables JWT auth in Swagger
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api-docs', app, document); // Swagger UI available at /api
  // Run Seeder
  const seederService = app.get(SeedersService);
  await seederService.seedAdmin();

  await app.listen(PORT, '0.0.0.0'); // supports IPv4 + IPv6
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`Swagger API docs available at http://localhost:${PORT}/api-docs`);
}
bootstrap();
