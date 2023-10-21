import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { AmazonS3Service } from 'src/amazon/amazon-s3.service';
// import { v4 as uuidv4 } from 'uuid';
import { CustomModel, CustomModelDocument } from './schema/model.schema';
import { InjectModel } from '@nestjs/mongoose';

export interface CustomModelProps {
  model: any;
  userId: string;
  modelId: string;
  // icon?: string;
  customModelId: string;
}

@Injectable()
export class ModelsService {
  constructor(
    @InjectModel(CustomModel.name)
    private readonly customModel: Model<CustomModelDocument>,
    private readonly amazonS3Service: AmazonS3Service,
  ) {}
  async createModel(
    data: Omit<CustomModelProps, 'customModelId'>,
  ): Promise<any> {
    try {
      const model = await this.customModel.create({
        modelId: data.modelId,
        userId: data.userId,
        // icon: data.icon,
      });

      await this.amazonS3Service.uploadCustomModel({
        ...data,
        customModelId: model._id.toString(),
      });

      console.log(model);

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
