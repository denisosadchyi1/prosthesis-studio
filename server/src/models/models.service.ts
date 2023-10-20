import { Injectable } from '@nestjs/common';
import { AmazonS3Service } from 'src/amazon/amazon-s3.service';
import { v4 as uuidv4 } from 'uuid';

export interface CustomModelProps {
  model: any;
  userId: string;
  modelId: string;
  customModelId: string;
}

@Injectable()
export class ModelsService {
  constructor(private readonly amazonS3Service: AmazonS3Service) {}
  async createModel(
    data: Omit<CustomModelProps, 'customModelId'>,
  ): Promise<any> {
    const customModelId = uuidv4();

    try {
      await this.amazonS3Service.uploadCustomModel({ ...data, customModelId });

      return 'Create custom model!';
    } catch (err) {
      throw new Error('Error save model');
    }
  }

  async getModelById(data: Omit<CustomModelProps, 'model'>): Promise<any> {
    if (data.customModelId && data.userId && data.modelId) {
      const model = await this.amazonS3Service.getCustomModelById(data);

      return model;
    }
  }
}
