/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
} from '@aws-sdk/client-s3';
import { CustomModelProps } from 'src/models/models.service';
import { DeleteModelDto } from 'src/models/dto/createModel.dto';

const expirationDate = new Date();
expirationDate.setFullYear(expirationDate.getFullYear() + 1);

@Injectable()
export class AmazonS3Service {
  private readonly s3Client = new S3Client({
    region: this.configService.getOrThrow('AWS_S3_REGION'),
  });

  constructor(private readonly configService: ConfigService) {}
  async uploadCustomModel(data: CustomModelProps) {
    try {
      await this.s3Client.send(
        new PutObjectCommand({
          Bucket: 'mern-app-test',
          Key: `${data.userId}/${data.modelId}/${data.customModelId}.json`,
          Body: JSON.stringify(data.model),
          Expires: expirationDate,
        }),
      );
    } catch (err) {
      throw new Error('Error save custom model S3');
    }
  }
  
  async getCustomModelById(data: Omit<CustomModelProps, 'model'>) {
    const getObjectCommand = new GetObjectCommand({
      Bucket: 'mern-app-test',
      Key: `${data.userId}/${data.modelId}/${data.customModelId}.json`,
    });

    try {
      const response = await this.s3Client.send(getObjectCommand);

      const model = await response.Body.transformToString();

      return JSON.parse(model);
    } catch (err) {
      throw new Error('Error get custom model S3');
    }
  }

  async deleteModelFile(data: DeleteModelDto) {
    const deleteObjectCommand = new DeleteObjectCommand({
      Bucket: 'mern-app-test',
      Key: `${data.userId}/${data.modelId}/${data.customModelId}.json`,
    });
    try {
      await this.s3Client.send(deleteObjectCommand);

      return 'Model was deleted!';
    } catch (err) {
      throw new Error('Error delete custom model S3');
    }
  }
}
