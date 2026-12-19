import { Global, Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { AppConfigModule } from '../../config/config.module';
import { AppConfigService } from '../../config/config.service';
import { RedisEvictionPolicyCheck } from './redis-eviction-policy.check';

@Global()
@Module({
  imports: [
    AppConfigModule,
    BullModule.forRootAsync({
      imports: [AppConfigModule],
      inject: [AppConfigService],
      useFactory: (config: AppConfigService) => ({
        connection: {
          url: config.redisUrl,      
          maxRetriesPerRequest: null,
          enableReadyCheck: false,
        },
      }),
    }),
  ],
  providers: [RedisEvictionPolicyCheck],
  exports: [BullModule],
})
export class BullmqModule {}