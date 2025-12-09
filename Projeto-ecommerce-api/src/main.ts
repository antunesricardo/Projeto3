import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Ativa validação global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Habilita CORS
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
  console.log(`E-commerce API rodando em: http://localhost:${process.env.PORT ?? 3000}`);
}
bootstrap();
