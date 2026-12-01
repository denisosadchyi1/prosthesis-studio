import { Global, Module } from '@nestjs/common';
import { APP_CONFIG, type AppConfig } from '../config/app-config';
import { MemoryStorageService } from './memory-storage.service';
import { S3StorageService } from './s3-storage.service';
import { StorageService } from './storage.service';

@Global()
@Module({
  providers: [
    {
      provide: StorageService,
      inject: [APP_CONFIG],
      useFactory: async (config: AppConfig): Promise<StorageService> => {
        if (config.storage.driver === 'memory') return new MemoryStorageService();

        const storage = new S3StorageService(config.storage);
        if (config.storage.createBucket) await storage.ensureBucket();
        return storage;
      },
    },
  ],
  exports: [StorageService],
})
export class StorageModule {}
