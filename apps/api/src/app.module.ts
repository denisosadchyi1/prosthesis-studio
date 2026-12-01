import { DynamicModule, Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { MongooseModule } from '@nestjs/mongoose';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { isAuthRateLimited } from './auth/auth-rate-limit';
import { AuthModule } from './auth/auth.module';
import { type AppConfig, loadConfig } from './config/app-config';
import { ConfigModule } from './config/config.module';
import { DesignsModule } from './designs/designs.module';
import { HealthModule } from './health/health.module';
import { StorageModule } from './storage/storage.module';
import { MeModule } from './users/me.module';

const ONE_MINUTE_MS = 60_000;

@Module({})
export class AppModule {
  static register(config: AppConfig = loadConfig()): DynamicModule {
    return {
      module: AppModule,
      imports: [
        ConfigModule.forRoot(config),
        MongooseModule.forRoot(config.mongoUri),
        ThrottlerModule.forRoot({
          throttlers: [
            { name: 'default', ttl: ONE_MINUTE_MS, limit: config.rateLimit.perMinute },
            {
              name: 'auth',
              ttl: ONE_MINUTE_MS,
              limit: config.rateLimit.authPerMinute,
              skipIf: (context) => !isAuthRateLimited(context),
            },
          ],
        }),
        StorageModule,
        AuthModule,
        DesignsModule,
        MeModule,
        HealthModule,
      ],
      providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
    };
  }
}
