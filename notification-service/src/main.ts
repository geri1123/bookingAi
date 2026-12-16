import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AppConfigService } from './config/config.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);


  app.enableShutdownHooks();

  const configService = app.get(AppConfigService);

  await app.listen(configService.port);

  console.log(`Notification service running on port ${configService.port}`);
}
bootstrap();