import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import cookieParser from "cookie-parser";
import { AppModule } from "./app.module";
import { AppConfigService } from "./config/config.service";

async function bootstrap() {
  // rawBody: true -> Nest e ruan trupin origjinal te kerkeses ne req.rawBody.
  // Pa te, verifikimi i nenshkrimit x-hub-signature-256 te Meta-s deshton per CDO webhook.
  const app = await NestFactory.create(AppModule, { rawBody: true });

  const configService = app.get(AppConfigService);

  app.use(cookieParser());

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Qe InboxWorkerService te ndalet rregullisht (SIGTERM nga Docker etj.).
  app.enableShutdownHooks();

  const port = configService.port;
  await app.listen(port);
  console.log(`communication-service running on port ${port}`);
}
bootstrap();