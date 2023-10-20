import { Module } from '@nestjs/common';
import { FileService } from 'src/file/file.service';
import { ModelsController } from './models.controller';
import { ModelsService } from './models.service';
import { AmazonS3Service } from 'src/amazon/amazon-s3.service';

@Module({
  controllers: [ModelsController],
  providers: [ModelsService, FileService, AmazonS3Service],
})
export class ModelsModule {}
