import { Module } from '@nestjs/common';
import { ModelsController } from './models.controller';
import { ModelsService } from './models.service';
import { AmazonS3Service } from 'src/amazon/amazon-s3.service';
import { MongooseModule } from '@nestjs/mongoose';
import { CustomModel, ModelClassSchema } from './schema/model.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: CustomModel.name, schema: ModelClassSchema },
    ]),
  ],
  controllers: [ModelsController],
  providers: [ModelsService, AmazonS3Service],
})
export class ModelsModule {}
