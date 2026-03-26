import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Validação global (mantido)
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  // CORS (mantido)
  app.enableCors();

  // Servir ficheiros estáticos (UPLOADS)
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads/',
  });

  // Porta (mantido)
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3000);

  console.log(
    `Server running on http://localhost:${process.env.PORT ?? 3000}`,
  );
}

bootstrap();
