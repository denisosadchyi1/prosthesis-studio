import { Module } from '@nestjs/common';
import { AmazonS3Service } from './amazon-s3.service';
import { FileService } from 'src/file/file.service';

@Module({
  providers: [AmazonS3Service, FileService],
})
export class AmazonModule {}
