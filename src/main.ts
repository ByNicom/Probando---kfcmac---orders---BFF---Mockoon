import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1. Habilitar CORS para permitir peticiones desde React (Vite: localhost:5173 o cualquier puerto)
  app.enableCors();

  // 2. Puerto de escucha (por defecto 3000 para el BFF)
  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`🚀 BFF KFCMac corriendo en http://localhost:${port}`);
}

bootstrap();
