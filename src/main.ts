import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { AllExceptionsFilter } from './common/exceptions/exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // enable validation globally
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,      // remove extra fields not in DTO
    forbidNonWhitelisted: true, // throw error if extra fields present
    transform: true,      // auto transform payload to DTO instance
    stopAtFirstError: true,
  }));
  // Global interceptor
  app.useGlobalInterceptors(new ResponseInterceptor());

  // Global Exception Filter (for errors)
  app.useGlobalFilters(new AllExceptionsFilter());
  // Swagger setup
  const swaggerConfig = new DocumentBuilder()
    .setTitle('My Task Management API')
    .setDescription('API documentation for NestJS + MongoDB project')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
