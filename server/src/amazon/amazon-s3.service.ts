import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  S3Client,
  PutObjectCommand,
  //   GetObjectCommand,
} from '@aws-sdk/client-s3';
import * as fs from 'fs';
// import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const expirationDate = new Date();
expirationDate.setFullYear(expirationDate.getFullYear() + 1);

@Injectable()
export class AmazonS3Service {
  private readonly s3Client = new S3Client({
    region: this.configService.getOrThrow('AWS_S3_REGION'),
  });

  constructor(private readonly configService: ConfigService) {}
  async upload(filePath: string, userId: string, modelId: string) {
    console.log(filePath, 'filePath');
    console.log(userId, 'userId');
    console.log(modelId, 'modelId');

    const fileContent = fs.readFileSync(filePath);
    const fileName = filePath.split('/').pop();

    try {
      await this.s3Client.send(
        new PutObjectCommand({
          Bucket: 'mern-app-test',
          Key: `${userId}/${modelId}/${fileName}`,
          Body: fileContent,
          Expires: expirationDate,
        }),
      );
    } catch (err) {
      throw new Error('Error S3');
    }
  }
}
