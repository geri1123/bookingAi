import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import cookieParser from "cookie-parser";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true });

  // Qe onModuleDestroy te thirret ne Ctrl+C / restart: outbox-i perfundon batch-in
  // aktual dhe producer-i i Kafka-s mbyllet rregullisht.
  app.enableShutdownHooks();

  app.use(cookieParser());

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const port = process.env.PORT ?? 8083;
  await app.listen(port);
  console.log(`billing-service running on port ${port}`);
}
bootstrap();